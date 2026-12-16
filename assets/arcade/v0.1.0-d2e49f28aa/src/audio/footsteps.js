// The campaign uses fixed spacing. Coastal emits contacts from the actual gait.
export function createFootsteps(){
  const spacing=24;
  let previous=null,distance=0;
  return (x,walking)=>{
    const delta=previous===null?0:Math.abs(x-previous);previous=x;
    if(!walking||delta>4){distance=0;return false;}
    distance+=delta;
    if(distance<spacing)return false;
    distance-=spacing;return true;
  };
}
