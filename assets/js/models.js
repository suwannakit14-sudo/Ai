/* Demo response engine: deliberately offline and not connected to a live AI. */
const ZenyaModels = (() => {
  const escapeHtml = value => value.replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[char]));
  function answer(prompt, provider) {
    const p = prompt.toLowerCase();
    const label = provider === "openai" ? "OpenAI (Demo)" : "Google Gemini (Demo)";
    let paragraphs;
    if (/สวัสดี|hello|hi\b|หวัดดี/.test(p)) {
      paragraphs = ["สวัสดีครับ! ยินดีต้อนรับสู่ ZENYA AI ✨","ตอนนี้คุณกำลังใช้งานโหมด Demo ซึ่งจำลองรูปแบบการตอบของผู้ช่วย AI เพื่อทดลองหน้าตาและระบบแชต"];
    } else if (/เว็บ|website|html|css|javascript|github/.test(p)) {
      paragraphs = ["ได้เลย! ลองแบ่งงานออกเป็นขั้นตอนเล็ก ๆ เพื่อให้พัฒนาและตรวจสอบได้ง่าย","**แนวทางเริ่มต้น**\n1. กำหนดเป้าหมายและฟีเจอร์หลัก\n2. สร้างโครงสร้าง HTML\n3. ตกแต่งด้วย CSS ให้รองรับมือถือ\n4. เขียน JavaScript สำหรับการทำงาน\n5. ทดสอบบน GitHub Pages","```js\n// ตัวอย่าง JavaScript\nconst project = 'ZENYA';\nconsole.log(`Welcome to ${project}!`);\n```"];
    } else if (/ไอเดีย|idea|แนะนำ|recommend/.test(p)) {
      paragraphs = ["ลองเริ่มจากสิ่งที่แก้ปัญหาได้จริงและทำให้เสร็จเป็นชิ้นงานก่อน","**ไอเดียที่น่าลอง**\n- เครื่องมือสำหรับนักพัฒนา\n- เว็บจัดการงานส่วนตัว\n- ศูนย์รวมแหล่งเรียนรู้\n- Dashboard วิเคราะห์ข้อมูล","เลือกหนึ่งไอเดีย แล้วทำเวอร์ชันเล็กที่ใช้งานได้จริงก่อนค่อยเพิ่มความสามารถ"];
    } else if (/อธิบาย|สอน|เรียนรู้|how|what|ทำยังไง/.test(p)) {
      paragraphs = ["วิธีที่ดีคือเริ่มจากภาพรวม แล้วค่อยแยกแนวคิดออกเป็นส่วนย่อย ๆ","1. ทำความเข้าใจว่าเรื่องนี้ใช้แก้ปัญหาอะไร\n2. เรียนรู้แนวคิดและคำศัพท์สำคัญ\n3. ทดลองตัวอย่างขนาดเล็ก\n4. สรุปสิ่งที่ได้และลองประยุกต์ใช้"];
    } else {
      paragraphs = ["ขอบคุณสำหรับข้อความครับ ผมได้รับคำถามของคุณแล้ว","นี่เป็น **คำตอบตัวอย่างจาก ZENYA AI Demo** เพื่อให้คุณทดลองระบบสนทนา การจัดเก็บประวัติ และหน้าตาการแสดงผลได้","เมื่อเชื่อมต่อผู้ให้บริการ AI จริงในอนาคต ระบบจึงจะสามารถสร้างคำตอบเฉพาะตามคำถามได้อย่างเต็มรูปแบบ"];
    }
    return { provider: label, text: paragraphs.join("\n\n") };
  }
  return { answer, escapeHtml };
})();
