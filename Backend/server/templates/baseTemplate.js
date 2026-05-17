const baseTemplate = ({ title, preview, content }) => `
  <div style="margin:0;padding:24px;background:#f6f1ea;font-family:Arial,sans-serif;color:#2f241f;">
    <div style="max-width:640px;margin:0 auto;background:#fff;border-radius:18px;overflow:hidden;border:1px solid #e7ddd1;">
      <div style="padding:24px 32px;background:linear-gradient(135deg,#5e3023,#a66d4f);color:#fff;">
        <p style="margin:0;font-size:12px;letter-spacing:2px;text-transform:uppercase;">${preview}</p>
        <h1 style="margin:12px 0 0;font-size:28px;line-height:1.2;">${title}</h1>
      </div>
      <div style="padding:32px;">
        ${content}
      </div>
      <div style="padding:18px 32px;border-top:1px solid #eee;background:#faf7f3;font-size:13px;color:#6f625a;">
        MahaLaxmi Furniture<br />
        Crafted comfort for every home
      </div>
    </div>
  </div>
`;

module.exports = baseTemplate;
