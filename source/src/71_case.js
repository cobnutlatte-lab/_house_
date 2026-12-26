/* ==== 1.7.11 경찰: 문태석 사건에 끌려 들어가기 ====
   수첩(journal)을 읽기 전: 경찰은 지난주에 사라진 아이(이름 없음)를 찾는다. 수녀·신부는 묻지도 않은 옛 이름으로 되묻는다.
   수첩을 읽은 뒤: 경찰 입에서 먼저 수첩 첫 장의 이름이 나온다. */
{
 const JN=()=>!!(S&&S.docs&&S.docs.includes('journal'));
 const pick=(key,lead)=>{for(const e of DLG[key])for(const o of e.o)if(typeof o[0]==='string'&&o[0].startsWith(lead))return o;return null};
 const swap=(o,before,after,note)=>{if(!o)return;const f=o[1];
  Object.defineProperty(o,0,{get:()=>NM(JN()?after:before),configurable:true});
  o[1]=()=>{f&&f();if(JN()&&note){const m=$('msg');m.innerHTML+='<br>'+gx(NM(note))}}};
 swap(pick('nun','⟦F을⟧'),'지난주에 없어진 아이를 찾습니다.','⟦F을⟧ 찾습니다.','(사진 속 아이 이름이 아니다. 수첩 첫 장의 이름이 먼저 나왔다.)');
 swap(pick('priest','⟦F이라는⟧'),'이 아이를 찾습니다. 지난주에 없어졌어요.','⟦F이라는⟧ 아이를 찾습니다.','(사진을 돌려받고서야 알았다. 방금 부른 건 문태석이 찾던 이름이었다.)');
 swap(pick('child','⟦I⟧ 맞지'),'너, 사진 속 애 맞지? 데리러 왔어.','⟦I⟧ 맞지? 데리러 왔어.','(얼굴은 사진과 다르다. 그런데도 그 이름으로 불렀다.)');
}
