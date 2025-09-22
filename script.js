// Fetch and display data from a local file using XMLHttpRequest
function fetchLocalFile() {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'sample.txt', true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                document.getElementById('result').innerText = xhr.responseText;
            } else {
                document.getElementById('result').innerText = 'Could not load file.';
            }
        }
    };
    xhr.send();
}

// Fetch and display Namaz times for Islamabad, Pakistan
function fetchNamazTimes() {
    var xhr = new XMLHttpRequest();
    var url = 'https://api.aladhan.com/v1/timingsByCity?city=Islamabad&country=Pakistan&method=2';
    xhr.open('GET', url, true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var response = JSON.parse(xhr.responseText);
            if (response.code === 200 && response.data && response.data.timings) {
                var t = response.data.timings;
                var html = '<strong>Namaz Times for Islamabad, Pakistan</strong><ul>' +
                    '<li>Fajr: ' + t.Fajr + '</li>' +
                    '<li>Dhuhr: ' + t.Dhuhr + '</li>' +
                    '<li>Asr: ' + t.Asr + '</li>' +
                    '<li>Maghrib: ' + t.Maghrib + '</li>' +
                    '<li>Isha: ' + t.Isha + '</li>' +
                    '<li>Sunrise: ' + t.Sunrise + '</li>' +
                    '<li>Sunset: ' + t.Sunset + '</li>' +
                    '</ul>';
                document.getElementById('result').innerHTML = html;
            } else {
                document.getElementById('result').innerHTML = 'Could not fetch Namaz times.';
            }
        }
    };
    xhr.send();
}

// Fetch and display a list of posts
function fetchPosts() {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts?_limit=5', true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var posts = JSON.parse(xhr.responseText);
            var html = '<strong>Posts List:</strong><ul>';
            posts.forEach(function(post) {
                html += '<li><strong>' + post.title + '</strong><br>' + post.body + '</li>';
            });
            html += '</ul>';
            document.getElementById('result').innerHTML = html;
        }
    };
    xhr.send();
}

// Fetch and display a random post
function fetchPost() {
    var xhr = new XMLHttpRequest();
    var postId = Math.floor(Math.random() * 100) + 1;
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts/' + postId, true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var post = JSON.parse(xhr.responseText);
            var html = '<strong>Post Title:</strong> ' + post.title + '<br>' +
                       '<strong>Body:</strong> <br>' + post.body;
            document.getElementById('result').innerHTML = html;
        }
    };
    xhr.send();
}

// Fetch and display a random user
function fetchUser() {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://randomuser.me/api/', true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var data = JSON.parse(xhr.responseText);
            var user = data.results[0];
            var html = '<strong>Name:</strong> ' + user.name.first + ' ' + user.name.last + '<br>' +
                       '<strong>Email:</strong> ' + user.email + '<br>' +
                       '<img src="' + user.picture.medium + '" alt="User Picture">';
            document.getElementById('result').innerHTML = html;
        }
    };
    xhr.send();
}

// Grammar check using LanguageTool API
function checkGrammar() {
    var text = document.getElementById("textInput").value;
    var xhr = new XMLHttpRequest();
    xhr.open("POST", "https://api.languagetool.org/v2/check", true);
    xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                var response = JSON.parse(xhr.responseText);
                var resultDiv = document.getElementById("result");

                if (response.matches.length === 0) {
                    resultDiv.innerHTML = "<b>No grammar issues found ✅</b>";
                } else {
                    var html = "<h3>Grammar Issues:</h3><ul>";
                    response.matches.forEach(function(match) {
                        html += "<li><b>" + match.message + "</b>" +
                                " (suggestion: " + match.replacements.map(r => r.value).join(", ") + ")</li>";
                    });
                    html += "</ul>";
                    resultDiv.innerHTML = html;
                }
            } else {
                document.getElementById("result").innerHTML = "⚠️ Error checking grammar.";
            }
        }
    };
    debugger
    var params = "text=" + encodeURIComponent(text) + "&language=en-US";
    xhr.send(params);
}

// function checkGrammarWithGrammarBot() {
//   var text = document.getElementById("textInput").value;
//   var xhr = new XMLHttpRequest();
//   xhr.open("POST", "https://api.grammarbot.io/v2/check", true);
//   xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

//   xhr.onreadystatechange = function() {
//     if (xhr.readyState === 4) {
//       if (xhr.status === 200) {
//         var resp = JSON.parse(xhr.responseText);
//         var resultDiv = document.getElementById("result");
//         if (!resp.matches || resp.matches.length === 0) {
//           resultDiv.innerHTML = "<b>No grammar issues found ✅</b>";
//         } else {
//           var html = "<h3>Grammar Issues (GrammarBot):</h3><ul>";
//           resp.matches.forEach(function(match) {
//             html += "<li><b>" + match.message + "</b>" +
//                     " (suggestions: " + match.replacements.map(r => r.value).join(", ") + ")</li>";
//           });
//           html += "</ul>";
//           resultDiv.innerHTML = html;
//         }
//       } else {
//         document.getElementById("result").innerHTML = "⚠️ Error checking grammar.";
//       }
//     }
//   };

//   var params = "text=" + encodeURIComponent(text) + "&language=en-US";
//   xhr.send(params);
// }


// Fetch and display random advice from Advice Slip API
function fetchAdvice() {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://api.adviceslip.com/advice', true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var response = JSON.parse(xhr.responseText);
            var advice = response.slip.advice;
            document.getElementById('result').innerHTML =
                '<strong>Random Advice:</strong><br>' + advice;
        }
    };
    xhr.send();
}

