// Each entry creates a searchable project. Prices are in lakhs of rupees.
// Use null for an unconfirmed stage or minimum price.
export const properties = [
 {title:'Capital Avenue',area:'Chevitikallu–Kanchikacherla',kind:'Plots',stage:null,minimumLakhs:null,photo:'/assets/gate.webp',url:'/project/',size:'167 sq. yd.'}
]
export function matches(item,{area,kind,stage,limit}){
 return (!area||area===item.area)&&(!kind||kind===item.kind)&&(!stage||stage===item.stage)
 &&(limit==='any'||(item.minimumLakhs!=null && item.minimumLakhs<=Number(limit)))
}
