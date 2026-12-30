// Display geometry is kept independent of React for deterministic camera tests.
export const WORLD_WIDTH=960;
export const WORLD_HEIGHT=480;
export type CameraPoint=[number,number];

export type CameraMode="fit"|"fill";

export function viewportFor(width:number,height:number,zoom:number,mode:CameraMode="fit") {
  const scale=(mode==="fill"?Math.max:Math.min)(Math.max(1,width)/WORLD_WIDTH,Math.max(1,height)/WORLD_HEIGHT)*zoom;
  return { scale, width:Math.max(1,width)/scale, height:Math.max(1,height)/scale };
}

export function clampCenter(center:CameraPoint,viewport:{width:number;height:number}):CameraPoint {
  const clamp=(value:number,extent:number,span:number)=>span>=extent-1e-8?extent/2:Math.min(extent-span/2,Math.max(span/2,value));
  return [clamp(center[0],WORLD_WIDTH,viewport.width),clamp(center[1],WORLD_HEIGHT,viewport.height)];
}
