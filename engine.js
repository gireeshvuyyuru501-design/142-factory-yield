// Factory Yield — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==3 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  if(!a||b>a||c>b)throw Error('Invalid counts');
  return [100*(1-b/a),100*(1-(b-c)/a),100*(b-c)/a]
}
if(typeof module!=='undefined')module.exports=score
