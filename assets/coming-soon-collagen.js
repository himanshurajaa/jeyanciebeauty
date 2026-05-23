// ── COUNTDOWN ──
function csUpdateCountdown() {
  var launch = new Date('2026-10-05T00:00:00');
  var now = new Date();
  var diff = launch - now;
  if (diff <= 0) {
    document.getElementById('cs-days').textContent = '0';
    document.getElementById('cs-hours').textContent = '00';
    document.getElementById('cs-mins').textContent = '00';
    document.getElementById('cs-secs').textContent = '00';
    return;
  }
  var days  = Math.floor(diff / (1000 * 60 * 60 * 24));
  var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  var secs  = Math.floor((diff % (1000 * 60)) / 1000);
  document.getElementById('cs-days').textContent  = days;
  document.getElementById('cs-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cs-mins').textContent  = String(mins).padStart(2, '0');
  document.getElementById('cs-secs').textContent  = String(secs).padStart(2, '0');
}

csUpdateCountdown();
setInterval(csUpdateCountdown, 1000);

// ── WAITLIST FORM ──
function csHandleSignup() {
  var emailInput = document.getElementById('cs-email');
  var email = emailInput.value.trim();
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    emailInput.style.borderColor = 'rgba(220,80,80,0.6)';
    emailInput.placeholder = 'Please enter a valid email';
    setTimeout(function() {
      emailInput.style.borderColor = 'rgba(199,166,74,0.3)';
      emailInput.placeholder = 'Your email address';
    }, 2500);
    return;
  }

  var KLAVIYO_PUBLIC_KEY = 'TY7bCC';
  var KLAVIYO_LIST_ID = 'UVWNHn';
  var btn = document.getElementById('cs-submit-btn');
  btn.textContent = 'Adding...';
  btn.disabled = true;

  fetch('https://a.klaviyo.com/client/subscriptions/?company_id=' + KLAVIYO_PUBLIC_KEY, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'revision': '2024-07-15'
    },
    body: JSON.stringify({
      data: {
        type: 'subscription',
        attributes: {
          custom_source: 'Collagen Elixir Coming Soon Page',
          profile: {
            data: {
              type: 'profile',
              attributes: {
                email: email
              }
            }
          }
        },
        relationships: {
          list: {
            data: {
              type: 'list',
              id: KLAVIYO_LIST_ID
            }
          }
        }
      }
    })
  })
  .then(function(res) {
    if (res.ok || res.status === 202) {
      document.getElementById('cs-form-wrap').style.display = 'none';
      document.getElementById('cs-success').classList.add('visible');
    } else {
      return res.text().then(function(text) {
        throw new Error(text);
      });
    }
  })
  .catch(function(err) {
    console.error('Klaviyo error:', err);
    btn.textContent = 'Notify Me';
    btn.disabled = false;
    emailInput.style.borderColor = 'rgba(220,80,80,0.6)';
    emailInput.placeholder = 'Something went wrong - try again';
  });
}

// Enter key support
document.addEventListener('DOMContentLoaded', function() {
  var input = document.getElementById('cs-email');
  if (input) {
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') csHandleSignup();
    });
  }
});