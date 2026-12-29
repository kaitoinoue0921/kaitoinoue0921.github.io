// 前の住所（/dinosaur/#run など）で来た人を、今のページへ送る
{const id=location.hash.slice(1);if(DEEP.includes(id))location.replace('/dinosaur/'+id+'/')}
