<template>
  <div id="contact">
    <div class="container">
      <div class="d-flex flex-column">
        <div>
          <h1 class="text-center text-white p-5">Contact Me</h1>
        </div>
        <div class="mb-5">
          <div class="d-flex flex-wrap justify-content-center gap-4">
            <div>
              <a href="linkedin.com" target="_blank">
                <img
                    src="https://www.svgrepo.com/show/448234/linkedin.svg"
                    alt="Linkedin"
                    class="icon-two"
                />
                <p class="text-white small">Linkedin</p>
              </a>
            </div>
            <div>
              <a href="github.com" target="_blank">
                <img
                    src="https://www.svgrepo.com/show/475654/github-color.svg"
                    alt="GitHub"
                    class="icon-two"
                />
                <p class="text-white small">GitHub</p>
              </a>
            </div>
            <div>
              <a href="gitlab.com" target="_blank">
                <img
                    src="https://www.svgrepo.com/show/448226/gitlab.svg"
                    alt="GitLab"
                    class="icon-two"
                />
                <p class="text-white small">GitLab</p>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="row justify-content-center">
        <div class="col-lg-8">
          <form id="contactForm" @submit.prevent="submitForm">
            <div class="mb-3">
              <label for="name" class="form-label text-white">Name</label>
              <input
                  type="text"
                  v-model="form.name"
                  class="form-control bg-dark text-white border-0"
                  id="name"
                  placeholder="Your Name"
                  required
              />
            </div>
            <div class="mb-3">
              <label for="email" class="form-label text-white">Email</label>
              <input
                  type="email"
                  v-model="form.email"
                  class="form-control bg-dark text-white border-0"
                  id="email"
                  placeholder="your@email.com"
                  required
              />
            </div>
            <div class="mb-3">
              <label for="message" class="form-label text-white">Message</label>
              <textarea
                  v-model="form.message"
                  class="form-control bg-dark text-white border-0"
                  id="message"
                  rows="5"
                  placeholder="Write your message..."
                  required
              ></textarea>
            </div>

            <div class="mb-3 d-flex align-items-center justify-content-between gap-3">
              <div ref="recaptchaContainer"></div>
              <button type="submit" class="btn btn-outline-light px-4" :disabled="isSubmitting">
                {{ isSubmitting ? "Sending..." : "Send Message" }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted, onBeforeUnmount } from "vue";
import { Notyf } from "notyf";

const notyf = new Notyf({ duration: 3000, position: { x: "right", y: "top" } });
const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

const form = reactive({ name: "", email: "", message: "" });
const isSubmitting = ref(false);

const recaptchaContainer = ref(null);
const recaptchaWidgetId = ref(null);
const recaptchaToken = ref("");

function onRecaptchaSuccess(token) { recaptchaToken.value = token; }
function onRecaptchaExpired() { recaptchaToken.value = ""; }

function renderRecaptcha() {
  if (!window.grecaptcha || !recaptchaContainer.value || recaptchaWidgetId.value !== null) return;
  recaptchaWidgetId.value = window.grecaptcha.render(recaptchaContainer.value, {
    sitekey: SITE_KEY,
    size: "normal",
    callback: onRecaptchaSuccess,
    "expired-callback": onRecaptchaExpired,
  });
}
function resetRecaptcha() {
  if (recaptchaWidgetId.value !== null && window.grecaptcha) {
    window.grecaptcha.reset(recaptchaWidgetId.value);
    recaptchaToken.value = "";
  }
}
function loadRecaptchaScript() {
  if (document.querySelector('script[src^="https://www.google.com/recaptcha/api.js"]')) return;
  const s = document.createElement("script");
  s.src = "https://www.google.com/recaptcha/api.js?render=explicit";
  s.async = true;
  s.defer = true;
  s.onload = renderRecaptcha;
  document.body.appendChild(s);
}

onMounted(() => {
  if (!SITE_KEY) {
    notyf.error("Missing VITE_RECAPTCHA_SITE_KEY");
    return;
  }
  loadRecaptchaScript();
  const interval = setInterval(() => {
    if (window.grecaptcha && window.grecaptcha.render) {
      renderRecaptcha();
      clearInterval(interval);
    }
  }, 100);
  onBeforeUnmount(() => clearInterval(interval));
});

const submitForm = async () => {
  if (isSubmitting.value) return;
  if (!recaptchaToken.value) {
    notyf.error("Please verify that you are not a robot.");
    return;
  }

  isSubmitting.value = true;
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        message: form.message,
        recaptchaToken: recaptchaToken.value,
      }),
    });
    const result = await res.json();

    if (result?.success) {
      notyf.success("Message sent successfully!");
      form.name = "";
      form.email = "";
      form.message = "";
    } else {
      notyf.error(result?.error || "Something went wrong. Please try again.");
    }
  } catch {
    notyf.error("Network error. Please try later.");
  } finally {
    isSubmitting.value = false;
    resetRecaptcha();
  }
};
</script>
