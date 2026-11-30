export function calculateAnalytics(prices:number[],windowSize=10){
 const movingAverage=prices.map((_,i)=>{const slice=prices.slice(Math.max(0,i-windowSize+1),i+1);return slice.reduce((a,b)=>a+b,0)/slice.length;});
 return {movingAverage,min:prices.length?Math.min(...prices):0,max:prices.length?Math.max(...prices):0,count:prices.length};
}
