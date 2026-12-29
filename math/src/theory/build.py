import json, sys, importlib
u = sys.argv[1]; importlib.import_module(u); import dsl
json.dump(dict(th=dsl.TH, ex=dsl.EX), open(sys.argv[2], 'w'), ensure_ascii=False); print(u, '理解する', len(dsl.TH), '解く', len(dsl.EX))
