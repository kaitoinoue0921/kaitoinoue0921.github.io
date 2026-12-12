# スタディスポットMAP 復旧手順

## 保全範囲
Supabase が唯一の正本。study_map_private.recovery_snapshots は管理者専用の復旧用コピーで、アプリからは参照・更新しない。
毎日 18:00 UTC（翌日03:00 JST）に pg_cron で取得。正常取得時に30日より古いスナップショットを削除。
対象：spots、reviews、wifi_speed_reports、study-map に属する comments。他のアプリのテーブルは対象外。

## 管理者向け確認（SQL Editor）
```sql
select id,captured_at,counts from study_map_private.recovery_snapshots order by captured_at desc;
select j.jobname,d.status,d.start_time,d.end_time
from cron.job_run_details d join cron.job j using(jobid)
where j.jobname='study-map-daily-snapshot'
order by d.start_time desc limit 10;
```

手動取得：
```sql
select study_map_private.capture_snapshot();
```

## 施設単位の欠損復元
1. 復旧対象と取得時刻を確認。
2. プレビュー（既定は true）。下記の値は実際の snapshot ID と施設 UUID に置換。
```sql
select study_map_private.restore_missing_spot(1,'00000000-0000-0000-0000-000000000000',true);
```
3. 内容を確認して、意図した削除でないことを確認してから false を指定して実行。
復元直前にスナップショットを取得し、施設、口コミ、Wi-Fi報告の欠損行だけを追加する。既存行を上書きしない。コメントの復元、既存行の編集取り消し、DB全体のロールバックは別途管理者が判断する。

## DB全体の障害に備える
同じDB内のコピーは誤操作への対策であり、プロジェクト消失やDB全体の破損には不十分。Supabase公式バックアップまたは、別の非公開保存先への定期的な論理バックアップを別途用意する。公開GitHubリポジトリにはバックアップ実データ・認証情報を置かない。
公式: https://supabase.com/docs/guides/platform/backups
