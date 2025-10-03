<template>
  <!--About Me-->
  <div class="col-12 mt-5 min-vh-100 bg-white p-lg-5" id="aboutme">
    <section class="py-5">
      <div class="container">
        <div class="row align-items-center gx-4">
          <div class="col-md-5">
            <div class="ms-md-2 ms-lg-5">
              <img
                  class="img-fluid rounded-3 mb-5"
                  :src="myPhoto"
              />
            </div>
          </div>
          <div class="col-md-6 offset-md-1">
            <div class="ms-md-2 ms-lg-5">
              <span class="text-dark">Full Stack Web Developer</span>
              <h2 class="display-5 fw-bold text-dark">
                Bhety Penetzdorfer
              </h2>
              <p class="text-dark">
                Hi. I'm a passionate junior software developer with a
                strong foundation in Java, JavaScript, Vue.js, React,
                and Node.js. With a background in automation technology
                and hands-on experience in fullstack projects—from
                AI-driven resume analysis tools to interactive
                marketplaces—I thrive at the intersection of user
                experience and technical precision. I love building
                intuitive, scalable applications and continuously
                explore new technologies like C#, Blazor, and Docker.
              </p>
              <p class="text-dark">
                After a career shift supported by intensive training and
                self-driven learning, I bring not only technical skills
                but also a resilient mindset shaped by years of managing
                complex family responsibilities. I'm excited to
                contribute to innovative teams that value growth,
                collaboration, and impactful software development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>

import myPhoto from '/images/myphoto.jpg'

</script>