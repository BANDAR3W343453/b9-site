function activate() {
    const key = document.getElementById("key").value;
    const status = document.getElementById("status");
  
    fetch("https://bb9.onrender.com/activate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ key })
    })
    .then(res => res.json())
    .then(data => {
      if (data.status === "activated") {
        status.innerText = "✅ تم التفعيل";
        status.style.color = "#00ffcc";
      } else {
        status.innerText = "❌ كلمة المرور غير صحيحة";
        status.style.color = "red";
      }
    })
    .catch(() => {
      status.innerText = "⚠️ السيرفر غير متصل";
      status.style.color = "orange";
    });
  }
  