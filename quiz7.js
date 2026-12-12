async function FB7Request(name,args={}) {
 let timer;try{return await Promise.race([fbData('rpc/'+name,'POST',args),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Server antwortet nicht. Bitte erneut versuchen.')),12000)})]);}finally{clearTimeout(timer);}
}
