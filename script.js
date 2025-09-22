// 🔄 Show loading spinner
function showLoading() {
  document.getElementById("result").innerHTML = '<div class="spinner"></div>';
}

// 👇 Smooth scroll to result div
function scrollToResult() {
  document.getElementById("result").scrollIntoView({ behavior: "smooth" });
}

// 📄 Load local file
function fetchLocalFile() {
  showLoading();
  axios.get("sample.txt")
    .then(res => {
      document.getElementById("result").innerText = res.data;
      scrollToResult();
    })
    .catch(err => {
      document.getElementById("result").innerText = "⚠️ Error: " + err.message;
      scrollToResult();
    });
}

// 🕌 Namaz Times
function fetchNamazTimes() {
  showLoading();
  axios.get("https://api.aladhan.com/v1/timingsByCity", {
    params: { city: "Islamabad", country: "Pakistan", method: 2 }
  })
  .then(res => {
    const t = res.data.data.timings;
    let html = "<strong>Namaz Times for Islamabad</strong><ul>";
    html += `<li>Fajr: ${t.Fajr}</li>`;
    html += `<li>Dhuhr: ${t.Dhuhr}</li>`;
    html += `<li>Asr: ${t.Asr}</li>`;
    html += `<li>Maghrib: ${t.Maghrib}</li>`;
    html += `<li>Isha: ${t.Isha}</li>`;
    html += `<li>Sunrise: ${t.Sunrise}</li>`;
    html += `<li>Sunset: ${t.Sunset}</li></ul>`;
    document.getElementById("result").innerHTML = html;
    scrollToResult();
  })
  .catch(err => {
    document.getElementById("result").innerText = "⚠️ Error: " + err.message;
    scrollToResult();
  });
}

// 📝 Posts List
function fetchPosts() {
  showLoading();
  axios.get("https://jsonplaceholder.typicode.com/posts?_limit=5")
    .then(res => {
      const posts = res.data;
      let html = "<strong>Posts List:</strong><ul>";
      posts.forEach(post => {
        html += `<li><strong>${post.title}</strong><br>${post.body}</li>`;
      });
      html += "</ul>";
      document.getElementById("result").innerHTML = html;
      scrollToResult();
    })
    .catch(err => {
      document.getElementById("result").innerText = "⚠️ Error: " + err.message;
      scrollToResult();
    });
}

// 📌 Random Post
function fetchPost() {
  showLoading();
  const postId = Math.floor(Math.random() * 100) + 1;
  axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}`)
    .then(res => {
      const post = res.data;
      const html = `<strong>Post Title:</strong> ${post.title}<br><strong>Body:</strong> ${post.body}`;
      document.getElementById("result").innerHTML = html;
      scrollToResult();
    })
    .catch(err => {
      document.getElementById("result").innerText = "⚠️ Error: " + err.message;
      scrollToResult();
    });
}

// 👤 Random User
function fetchUser() {
  showLoading();
  axios.get("https://randomuser.me/api/")
    .then(res => {
      const user = res.data.results[0];
      const html = `<strong>Name:</strong> ${user.name.first} ${user.name.last}<br>
                    <strong>Email:</strong> ${user.email}<br>
                    <img src="${user.picture.medium}" alt="User Picture">`;
      document.getElementById("result").innerHTML = html;
      scrollToResult();
    })
    .catch(err => {
      document.getElementById("result").innerText = "⚠️ Error: " + err.message;
      scrollToResult();
    });
}

// 💡 Advice
function fetchAdvice() {
  showLoading();
  axios.get("https://api.adviceslip.com/advice")
    .then(res => {
      const advice = res.data.slip.advice;
      document.getElementById("result").innerText = "💡 " + advice;
      scrollToResult();
    })
    .catch(err => {
      document.getElementById("result").innerText = "⚠️ Error: " + err.message;
      scrollToResult();
    });
}

// ✅ Grammar Check
function checkGrammar() {
  const text = document.getElementById("grammarInput").value;
  if (!text) {
    document.getElementById("result").innerText = "⚠️ Please type something.";
    scrollToResult();
    return;
  }

  showLoading();
  axios.post("https://api.languagetool.org/v2/check", new URLSearchParams({
    text: text,
    language: "en-US"
  }))
  .then(res => {
    const matches = res.data.matches;
    if (matches.length === 0) {
      document.getElementById("result").innerText = "✅ No grammar issues found.";
    } else {
      let html = "<strong>Grammar Issues:</strong><ul>";
      matches.forEach(m => {
        html += `<li>${m.message} (at word: <em>${m.context.text}</em>)</li>`;
      });
      html += "</ul>";
      document.getElementById("result").innerHTML = html;
    }
    scrollToResult();
  })
  .catch(err => {
    document.getElementById("result").innerText = "⚠️ Error: " + err.message;
    scrollToResult();
  });
}
