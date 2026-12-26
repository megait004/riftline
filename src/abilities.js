// Read by the local simulation, the host and the ability guide.
export const jet = {
 smoke:{charges:2,radius:3.35,duration:2.5,deploy:.6,flight:2,speed:28,cast:.25},
 lift:{charges:1,time:.6,height:5},
 dash:{prepare:1,window:7.5,time:.45,meters:11},
 knives:{windup:1.02,count:5,rate:6,volley:.45,damage:50}
}
export const neon = {
 wall:{charges:1,cast:1,deploy:.4,duration:4,dissolve:2,width:3.5,length:45,behind:1.5},
 stun:{charges:1,cast:.7,radius:5,windup:1,duration:2.5,flight:5,speed:36},
 sprint:{windup:.7,speed:9.11,drain:100/16,regen:100/60,slide:.6,meters:7},
 beam:{windup:1,duration:10,count:40,rate:20,min:10,regenDelay:.5,regen:20,airSpread:7}
}
export const ultCost=8
export const signatureKills=2
export function stock(agent,points=0){
 return {c:agent?neon.wall.charges:jet.smoke.charges,q:agent?neon.stun.charges:jet.lift.charges,needed:0,points}
}
export function award(s,kill){
 if(kill&&s.needed>0)s.needed--
 s.points=Math.min(ultCost,s.points+1)
}
export function abilityDamage(gun,part,meters,burst=false){
 const head=part==='head',leg=part==='leg'
 if(gun===3)return head?(burst?100:150):leg?42:jet.knives.damage
 const base=18-8*Math.min(1,Math.max(0,(meters-20)/22))
 return Math.floor(base*(head?3:leg?.85:1))
}
export const abilityData=[
 [
  ['Cloudburst','Giữ để lái quả khói bằng tâm ngắm. Khói tồn tại 2,5 giây, bán kính 3,35 m.','Khói'],
  ['Updraft','Bật cao 5 m. Giữ phím nhảy khi rơi để lượn.','Bật cao'],
  ['Tailwind','Nhấn để chuẩn bị trong 1 giây. Nhấn lại trong 7,5 giây để lướt theo hướng di chuyển. Hồi sau 2 mạng.','Lướt'],
  ['Blade Storm','5 dao. Hạ bằng dao đơn hồi đủ dao. Chuột phải phóng cả loạt và không hồi dao.','Phi dao']
 ],
 [
  ['Fast Lane','Dựng hai vách điện cách nhau 3,5 m trong 4 giây. Vách che tầm nhìn, đạn vẫn xuyên qua.','Tường điện'],
  ['Relay Bolt','Cầu nảy một lần. Mỗi điểm chạm phát nổ sau 1 giây, gây choáng 2,5 giây trong bán kính 5 m, kể cả bạn.','Cầu choáng'],
  ['High Gear','Bật hoặc tắt chạy nhanh. Chuột phải khi chạy để trượt. Pin đủ chạy 16 giây, hồi đầy sau 60 giây. Trượt hồi sau 2 mạng.','Tăng tốc'],
  ['Overdrive','Giữ bắn để phóng điện. Khi đang dùng chiêu, hạ đối thủ sẽ hồi đầy pin và đặt lại thời gian 10 giây.','Tia điện']
 ]
]
