(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var host = document.querySelector("[data-hero-three]");
  if (!host) return;

  import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js").then(function (THREE) {
    var canvas = document.createElement("canvas");
    canvas.className = "pointer-events-none absolute inset-0 z-[1] h-full w-full";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(50, 1, 0.1, 20);
    camera.position.z = 4;

    var count = 80;
    var positions = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    var material = new THREE.PointsMaterial({ color: 0xffa948, size: 0.035, transparent: true, opacity: 0.55 });
    scene.add(new THREE.Points(geometry, material));

    function resize() {
      var w = host.clientWidth;
      var h = host.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    var start = performance.now();
    function frame(now) {
      var t = (now - start) / 1000;
      scene.rotation.y = Math.sin(t * 0.15) * 0.08;
      renderer.render(scene, camera);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }).catch(function () {});
})();
