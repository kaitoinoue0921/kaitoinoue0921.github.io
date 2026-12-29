import os, json, sys, importlib.util as I
# 単元の名前は標準のモジュール（stat など）と重なることがあるので、ファイルの場所から読む
u = sys.argv[1]; H = os.path.dirname(os.path.abspath(__file__)); s = I.spec_from_file_location('unit_' + u, os.path.join(H, u + '.py')); s.loader.exec_module(I.module_from_spec(s)); import dsl
json.dump(dict(th=dsl.TH, ex=dsl.EX), open(sys.argv[2] if len(sys.argv) > 2 else os.path.join(H, 'data', u + '.json'), 'w'), ensure_ascii=False); print(u, '理解する', len(dsl.TH), '解く', len(dsl.EX))
