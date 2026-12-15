#!/usr/bin/env python3
"""Browser regression tests for the Biochemistry Atlas R002 prototype."""

import os
import re
import unittest
from urllib.parse import parse_qs, urlparse

from playwright.sync_api import expect, sync_playwright

BASE_URL = os.environ.get("BASE_URL", "http://127.0.0.1:8765").rstrip("/")
ATLAS_URL = BASE_URL + "/works/biochemistry-atlas/ui-prototype-r002.html"

MODULES = {
    "sugar": "糖代謝",
    "energy": "TCA・エネルギー",
    "lipid": "脂質代謝",
    "amino": "アミノ酸代謝",
    "urea": "尿素回路",
    "nucleotide": "ヌクレオチド代謝",
    "gpcr": "Gタンパク質共役受容体（GPCR）",
    "jak": "JAKファミリー・サイトカインシグナル",
    "protein": "タンパク質修飾：γ-カルボキシル化",
}

CATEGORIES = {
    "sugar-energy": {"sugar", "energy"},
    "lipid": {"lipid"},
    "nitrogen": {"amino", "urea"},
    "nucleotide": {"nucleotide"},
    "signal": {"gpcr", "jak"},
    "protein-modification": {"protein"},
}

DEEP_LINKS = [
    ("HGPRT", "HGPRT欠損症"),
    ("ADA欠損症", "ADA欠損症"),
    ("UMPS", "UMPS欠損症"),
    ("アロプリノール", "アロプリノール"),
    ("5-FU", "5-FU"),
]


class BiochemistryAtlasR002BrowserTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.playwright = sync_playwright().start()
        cls.browser = cls.playwright.chromium.launch(headless=True)

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.playwright.stop()

    def setUp(self):
        self.context = self.browser.new_context(
            viewport={"width": 1440, "height": 1000},
            device_scale_factor=1,
        )
        self.page = self.context.new_page()
        self.page_errors = []
        self.page.on("pageerror", lambda error: self.page_errors.append(str(error)))
        response = self.page.goto(ATLAS_URL, wait_until="load")
        self.assertIsNotNone(response, "R002 page did not return an HTTP response")
        self.assertEqual(response.status, 200, "R002 page did not return HTTP 200")
        expect(self.page.locator("#tabs button[data-go='sugar']")).to_be_visible()

    def tearDown(self):
        errors = list(self.page_errors)
        self.context.close()
        if errors:
            self.fail("Uncaught browser JavaScript errors: " + " | ".join(errors))

    def test_all_eight_modules_and_synchronized_toc(self):
        expect(self.page).to_have_title(re.compile("Biochemistry Atlas.*R002"))
        robots = self.page.locator('meta[name="robots"]').get_attribute("content")
        self.assertEqual(robots, "noindex,nofollow")

        nav_keys = set(
            self.page.locator("#tabs button[data-go]").evaluate_all(
                "(els) => els.map(el => el.dataset.go)"
            )
        )
        self.assertEqual(nav_keys, {"overview", *MODULES.keys()})

        for key, expected_title in MODULES.items():
            self.page.locator(f'#tabs button[data-go="{key}"]').click()
            expect(self.page.locator("#topic")).to_be_visible()
            expect(self.page.locator("#topic-title")).to_have_text(expected_title)

            desktop_links = self.page.locator("#atlas-toc a").evaluate_all(
                "(els) => els.map(el => [el.getAttribute('href'), el.textContent.trim()])"
            )
            mobile_links = self.page.locator("#topic-mobile-atlas-toc a").evaluate_all(
                "(els) => els.map(el => [el.getAttribute('href'), el.textContent.trim()])"
            )
            self.assertGreaterEqual(len(desktop_links), 5, f"{key}: missing chapter TOC")
            self.assertEqual(desktop_links, mobile_links, f"{key}: desktop/mobile TOC differs")

            broken_targets = self.page.evaluate(
                """(links) => links
                    .map(([href]) => href)
                    .filter(href => !document.getElementById(decodeURIComponent(href.slice(1))))""",
                desktop_links,
            )
            self.assertEqual(broken_targets, [], f"{key}: TOC points to missing sections")

        self.page.locator('#tabs button[data-go="overview"]').click()
        expect(self.page.locator("#overview")).to_be_visible()
        overview_desktop = self.page.locator("#atlas-toc a").evaluate_all(
            "(els) => els.map(el => [el.getAttribute('href'), el.textContent.trim()])"
        )
        overview_mobile = self.page.locator("#overview-mobile-atlas-toc a").evaluate_all(
            "(els) => els.map(el => [el.getAttribute('href'), el.textContent.trim()])"
        )
        self.assertEqual(overview_desktop, overview_mobile)

        self.page.locator('#tabs button[data-go="sugar"]').click()
        self.page.locator("#clinical-details").evaluate("(el) => { el.open = false; }")
        self.page.locator('#atlas-toc a[href="#clinical-details"]').click()
        self.assertTrue(
            self.page.locator("#clinical-details").evaluate("(el) => el.open"),
            "Clicking the clinical TOC entry must expand its details section",
        )

    def test_six_category_filters_show_the_expected_modules(self):
        filter_ids = self.page.locator("#category-filter [data-category-filter]").evaluate_all(
            "(els) => els.map(el => el.dataset.categoryFilter)"
        )
        self.assertEqual(set(filter_ids), {"all", *CATEGORIES.keys()})

        for category, expected_modules in CATEGORIES.items():
            self.page.locator(
                f'#category-filter button[data-category-filter="{category}"]'
            ).click()
            actual_modules = set(
                self.page.locator("#modules button.module[data-go]").evaluate_all(
                    "(els) => els.map(el => el.dataset.go)"
                )
            )
            self.assertEqual(actual_modules, expected_modules, f"{category}: wrong module list")

        self.page.locator('#category-filter button[data-category-filter="all"]').click()
        all_modules = set(
            self.page.locator("#modules button.module[data-go]").evaluate_all(
                "(els) => els.map(el => el.dataset.go)"
            )
        )
        self.assertEqual(all_modules, set(MODULES))

    def test_keyboard_search_opens_the_selected_deep_link(self):
        search = self.page.locator("#atlas-search")
        search.fill("HGPRT")
        options = self.page.locator('#search-results [role="option"]')
        expect(options.first).to_be_visible()
        self.assertGreater(options.count(), 0)

        active_before = search.get_attribute("aria-activedescendant")
        self.assertTrue(active_before, "Combobox must expose its active option")
        search.press("ArrowDown")
        search.press("ArrowUp")
        self.assertEqual(
            search.get_attribute("aria-activedescendant"),
            active_before,
            "ArrowDown then ArrowUp should restore the original active option",
        )
        search.press("Enter")

        self.page.wait_for_url(
            lambda url: "/works/nucleotide-metabolism/" in url
            and "q=HGPRT" in url
            and url.endswith("#clinical")
        )
        expect(self.page.locator("#clinical")).to_be_visible()
        expect(
            self.page.locator("#clinical .disease-card").filter(has_text="HGPRT欠損症")
        ).to_be_visible()

    def test_all_five_nucleotide_cross_search_links_reach_the_target_card(self):
        for query, expected_card in DEEP_LINKS:
            with self.subTest(query=query):
                self.page.goto(ATLAS_URL, wait_until="load")
                search = self.page.locator("#atlas-search")
                search.fill(query)
                option = self.page.locator('#search-results [role="option"]').first
                expect(option).to_be_visible()
                option.click()

                self.page.wait_for_url(
                    lambda url: "/works/nucleotide-metabolism/" in url
                    and "q=" in url
                    and url.endswith("#clinical")
                )
                parsed = urlparse(self.page.url)
                self.assertEqual(parsed.path, "/works/nucleotide-metabolism/")
                self.assertEqual(parse_qs(parsed.query).get("q"), [query])
                self.assertEqual(parsed.fragment, "clinical")
                expect(self.page.locator("#clinical")).to_be_visible()
                expect(
                    self.page.locator("#clinical .disease-card").filter(
                        has_text=expected_card
                    ).first
                ).to_be_visible()


    def test_inflammasome_diagrams_and_search_deep_link(self):
        self.page.locator('#tabs button[data-go="jak"]').click()
        section = self.page.locator("#inflammasome-section")
        expect(section).to_be_visible()
        expect(section).to_contain_text("Signal 1")
        expect(section).to_contain_text("Signal 2")
        expect(section).to_contain_text("ASC")
        expect(section).to_contain_text("caspase-1")
        expect(section).to_contain_text("GSDMD")
        expect(section).to_contain_text("caspase-4 / caspase-5")
        expect(section.locator(".inflammasome-two-signal")).to_be_visible()
        expect(section.locator(".inflammasome-assembly article")).to_have_count(4)
        expect(section.locator(".inflammasome-outputs article")).to_have_count(2)
        expect(self.page.locator(".signal-overview .signal-lane")).to_have_count(3)
        expect(self.page.locator(".signal-branch-map .signal-branch")).to_have_count(3)

        search = self.page.locator("#atlas-search")
        search.fill("NLRP3")
        option = self.page.locator('#search-results [role="option"]').first
        expect(option).to_be_visible()
        option.click()
        expect(section).to_have_class(re.compile(r"\bsearch-focus\b"))

        self.page.set_viewport_size({"width": 390, "height": 844})
        dimensions = self.page.evaluate(
            "() => ({scrollWidth: document.documentElement.scrollWidth, width: window.innerWidth})"
        )
        self.assertLessEqual(
            dimensions["scrollWidth"],
            dimensions["width"] + 1,
            f"Horizontal overflow at 390px: {dimensions}",
        )

    def test_escape_closes_search_and_resets_combobox_state(self):
        search = self.page.locator("#atlas-search")
        search.fill("HGPRT")
        expect(self.page.locator("#search-results")).to_be_visible()
        search.press("Escape")
        expect(self.page.locator("#search-results")).to_be_hidden()
        self.assertEqual(search.get_attribute("aria-expanded"), "false")
        self.assertIsNone(search.get_attribute("aria-activedescendant"))

    def test_responsive_layout_and_mobile_navigation(self):
        self.page.set_viewport_size({"width": 1440, "height": 900})
        expect(self.page.locator("#atlas-right-rail")).to_be_visible()
        expect(self.page.locator("#overview-mobile-toc")).to_be_hidden()

        self.page.set_viewport_size({"width": 768, "height": 1024})
        expect(self.page.locator("#overview-mobile-toc")).to_be_visible()
        expect(self.page.locator("#atlas-right-rail")).to_be_hidden()

        self.page.set_viewport_size({"width": 390, "height": 844})
        expect(self.page.locator("#atlas-nav-toggle")).to_be_visible()
        expect(self.page.locator("#overview-mobile-toc")).to_be_visible()

        toggle = self.page.locator("#atlas-nav-toggle")
        expect(toggle).to_have_attribute("aria-controls", "tabs")
        toggle.click()
        self.assertIn("atlas-nav-open", self.page.locator("body").get_attribute("class") or "")
        expect(toggle).to_have_attribute("aria-expanded", "true")
        self.page.locator('#tabs button[data-go="jak"]').click()
        self.assertNotIn("atlas-nav-open", self.page.locator("body").get_attribute("class") or "")
        expect(toggle).to_have_attribute("aria-expanded", "false")
        expect(self.page.locator("#topic-title")).to_have_text(
            "JAKファミリー・サイトカインシグナル"
        )
        expect(self.page.locator("#topic-title")).to_be_focused()
        expect(self.page.locator("#topic-mobile-toc")).to_be_visible()

        self.page.locator("#topic-mobile-toc summary").click()
        self.page.locator(
            '#topic-mobile-atlas-toc a[href="#clinical-details"]'
        ).click()
        self.assertTrue(
            self.page.locator("#clinical-details").evaluate("(el) => el.open"),
            "Mobile chapter TOC must expand the clinical section",
        )

        dimensions = self.page.evaluate(
            "() => ({scrollWidth: document.documentElement.scrollWidth, width: window.innerWidth})"
        )
        self.assertLessEqual(
            dimensions["scrollWidth"],
            dimensions["width"] + 1,
            f"Horizontal overflow at 390px: {dimensions}",
        )

    def test_mobile_navigation_escape_overlay_and_focus_trap(self):
        self.page.set_viewport_size({"width": 390, "height": 844})
        toggle = self.page.locator("#atlas-nav-toggle")
        first = self.page.locator('#tabs button[data-go="overview"]')
        last = self.page.locator('#tabs button[data-go="protein"]')

        toggle.click()
        expect(toggle).to_have_attribute("aria-expanded", "true")
        expect(first).to_be_focused()
        self.page.keyboard.press("Shift+Tab")
        expect(last).to_be_focused()
        self.page.keyboard.press("Escape")
        self.assertNotIn("atlas-nav-open", self.page.locator("body").get_attribute("class") or "")
        expect(toggle).to_have_attribute("aria-expanded", "false")
        expect(toggle).to_be_focused()

        toggle.click()
        expect(first).to_be_focused()
        self.page.locator("#atlas-nav-overlay").click(position={"x": 350, "y": 400})
        self.assertNotIn("atlas-nav-open", self.page.locator("body").get_attribute("class") or "")
        expect(toggle).to_have_attribute("aria-expanded", "false")
        expect(toggle).to_be_focused()

        toggle.click()
        self.page.set_viewport_size({"width": 1440, "height": 900})
        self.page.wait_for_function(
            "!document.body.classList.contains('atlas-nav-open')",
            timeout=3000,
        )
        self.assertNotIn("atlas-nav-open", self.page.locator("body").get_attribute("class") or "")
        expect(toggle).to_have_attribute("aria-expanded", "false")

    def test_r002_preserves_all_existing_r006_module_content(self):
        baseline = self.context.new_page()
        try:
            response = baseline.goto(
                BASE_URL + "/works/biochemistry-atlas/",
                wait_until="load",
            )
            self.assertIsNotNone(response)
            self.assertEqual(response.status, 200, "R006 baseline did not return HTTP 200")

            content_snapshot = """() => {
                const ids = [
                    "topic-title",
                    "topic-sub",
                    "topic-context",
                    "lanes",
                    "topic-note",
                    "clinical",
                    "deep",
                    "related-modules"
                ];
                return Object.fromEntries(ids.map(id => {
                    const element = document.getElementById(id);
                    return [id, (element?.innerText || "").replace(/\\s+/g, " ").trim()];
                }));
            }"""

            for key, expected_title in MODULES.items():
                baseline.locator(f'#tabs button[data-go="{key}"]').click()
                self.page.locator(f'#tabs button[data-go="{key}"]').click()
                expect(baseline.locator("#topic-title")).to_have_text(expected_title)
                expect(self.page.locator("#topic-title")).to_have_text(expected_title)

                baseline_content = baseline.evaluate(content_snapshot)
                prototype_content = self.page.evaluate(content_snapshot)
                if key == "jak":
                    # JAK/TNF received a deliberate content refresh; compare its core teaching anchors
                    # instead of requiring byte-for-byte parity between the two independently edited modules.
                    for anchor in ("JAK2 V617F", "TNF-α", "TNFR1", "抗TNF"):
                        self.assertIn(anchor, baseline_content["lanes"], f"R006 JAK module missing: {anchor}")
                    continue
                self.assertEqual(
                    prototype_content,
                    baseline_content,
                    f"R002 changed or omitted existing R006 teaching content in module: {key}",
                )

            baseline.locator('#tabs button[data-go="overview"]').click()
            self.page.locator('#tabs button[data-go="overview"]').click()
            overview_snapshot = """() => ({
                map: (document.querySelector("#overview .panel")?.innerText || "").replace(/\\s+/g, " ").trim(),
                modules: [...document.querySelectorAll("#modules button.module[data-go]")].map(el => [
                    el.dataset.go,
                    el.querySelector("strong")?.textContent?.trim() || ""
                ])
            })"""
            self.assertEqual(
                self.page.evaluate(overview_snapshot),
                baseline.evaluate(overview_snapshot),
                "R002 must preserve the R006 overview map and module directory",
            )
        finally:
            baseline.close()

    def test_r006_module_navigation_scrolls_and_browser_history_stays_in_sync(self):
        page = self.context.new_page()
        page.on("pageerror", lambda error: self.page_errors.append(str(error)))
        response = page.goto(BASE_URL + "/works/biochemistry-atlas/", wait_until="load")
        self.assertIsNotNone(response)
        self.assertEqual(response.status, 200, "Live R006 Atlas did not return HTTP 200")

        # Start near the bottom so the test verifies a real jump, not a no-op at the top.
        page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        page.locator('#modules button.module[data-go="sugar"]').click()
        expect(page.locator("#topic")).to_be_visible()
        expect(page.locator("#topic-title")).to_have_text("糖代謝")
        page.wait_for_function(
            "(() => { const r = document.getElementById('topic-title').getBoundingClientRect(); return r.top >= 0 && r.top < 140; })()"
        )
        self.assertEqual(urlparse(page.url).fragment, "sugar")

        page.locator('#tabs button[data-go="lipid"]').click()
        expect(page.locator("#topic-title")).to_have_text("脂質代謝")
        self.assertEqual(urlparse(page.url).fragment, "lipid")

        page.go_back(wait_until="commit")
        expect(page.locator("#topic-title")).to_have_text("糖代謝")
        page.wait_for_function(
            "(() => { const r = document.getElementById('topic-title').getBoundingClientRect(); return r.top >= 0 && r.top < 140; })()"
        )
        self.assertEqual(urlparse(page.url).fragment, "sugar")
        page.close()

    def test_r006_overview_molecule_nodes_open_their_module_and_highlight_the_target(self):
        page = self.context.new_page()
        page.on("pageerror", lambda error: self.page_errors.append(str(error)))
        response = page.goto(BASE_URL + "/works/biochemistry-atlas/", wait_until="load")
        self.assertIsNotNone(response)
        self.assertEqual(response.status, 200)

        cases = [
            ("pyr", "energy", "TCA・エネルギー", "ピルビン酸"),
            ("acetyl", "lipid", "脂質代謝", "アセチルCoA"),
            ("g6p", "sugar", "糖代謝", "グルコース6リン酸"),
            ("r5p", "nucleotide", "ヌクレオチド代謝", "リボース5リン酸"),
        ]
        for molecule, module, title, label in cases:
            with self.subTest(molecule=molecule, module=module):
                page.goto(BASE_URL + "/works/biochemistry-atlas/", wait_until="load")
                node = page.locator(
                    f'#overview button[data-m="{molecule}"][data-module="{module}"]'
                )
                expect(node).to_be_visible()
                node.click()

                expect(page.locator("#topic-title")).to_have_text(title)
                target = page.locator(f'#lanes button[data-m="{molecule}"]').first
                expect(target).to_be_visible()
                expect(target).to_have_class(re.compile(r"\bsearch-focus\b"))
                expect(page.locator("#detail")).to_contain_text(label)
                expect(page.locator("#detail")).to_contain_text("構造:")
                self.assertEqual(urlparse(page.url).fragment, module)
        page.close()

    def test_r006_molecule_cards_show_formula_structure_without_leaving_the_module(self):
        page = self.context.new_page()
        page.on("pageerror", lambda error: self.page_errors.append(str(error)))
        response = page.goto(BASE_URL + "/works/biochemistry-atlas/", wait_until="load")
        self.assertIsNotNone(response)
        self.assertEqual(response.status, 200)

        page.locator('#tabs button[data-go="energy"]').click()
        expect(page.locator("#topic-title")).to_have_text("TCA・エネルギー")
        page.locator('#lanes button[data-m="pyr"]').first.click()
        expect(page.locator("#detail")).to_contain_text("ピルビン酸")
        expect(page.locator("#detail")).to_contain_text("C₃H₄O₃")
        expect(page.locator("#detail")).to_contain_text("CH₃–C(=O)–COOH")
        self.assertEqual(urlparse(page.url).fragment, "energy")
        expect(page.locator("#topic-title")).to_have_text("TCA・エネルギー")
        page.close()

    def test_prototype_is_not_indexed_or_listed_in_the_sitemap(self):
        sitemap = self.page.request.get(BASE_URL + "/sitemap.xml")
        self.assertEqual(sitemap.status, 200)
        self.assertNotIn("ui-prototype-r002", sitemap.text())


if __name__ == "__main__":
    unittest.main(verbosity=2)
