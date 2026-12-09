"""Apply one literal replacement to a tracked public text file."""
import json, os, re, subprocess
from pathlib import Path

def edit(data):
    name = data['path']
    p = Path(name)
    if (not re.fullmatch(r'[a-zA-Z0-9_][a-zA-Z0-9_./-]*\.(html|css|js|json|txt|xml)', name)
        or any(s.startswith('.') for s in name.split('/')) or p.as_posix()!=name
        or p.resolve()!=Path.cwd()/p or not p.is_file()):
        raise ValueError('invalid path')
    subprocess.run(['git','ls-files','--error-unmatch','--',name],check=True,stdout=subprocess.DEVNULL)
    if not re.fullmatch('[a-z0-9-]{6,40}', data['ticket']):
        raise ValueError('invalid ticket')
    src=p.read_bytes().decode()
    old,new=data['before'],data.get('after','')
    if not old or len(old)+len(new)>20000 or data['mode'] not in ('inspect','draft','publish'):
        raise ValueError('invalid input')
    n=src.count(old)
    i=src.find(old)
    excerpt=src[max(0,i-65):i+120] if n else ''
    if data['mode'] in ('draft','publish'):
        if n!=1 or src.find(old,i+1)>=0 or old==new or not new.strip():
            raise ValueError('need exactly one match and nonempty change')
        out=src.replace(old,new,1)
        if p.suffix=='.json':
            json.loads(out)
        p.write_bytes(out.encode())
        subprocess.run(['git','add','--',name],check=True)
    return f'{n} match: ' + ' '.join(excerpt.split())

if __name__=='__main__':
    result=edit(json.loads(Path(os.environ['GITHUB_EVENT_PATH']).read_text())['inputs'])
    with open(os.environ['GITHUB_OUTPUT'],'a') as f:
        print('excerpt='+result,file=f)
