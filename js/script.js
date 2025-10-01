const area = document.querySelector(".js-area");
const wrap = document.querySelector(".js-wrap");
const items = document.querySelectorAll(".js-item");
const fywraps = document.querySelectorAll(".fywraps");
const num = items.length;

// 横スクロール処理
let windowSize = window.outerWidth;
// mdサイズで切り替え
if (windowSize >= 768) {
  gsap.set(wrap, { width: num * 100 + "%" });
  gsap.set(items, { width: 100 / num + "%" });
  //横スクロール
  gsap.to(items, {
    xPercent: -100 * 2, //x方向に移動させる
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: area, //トリガー
      start: "top top", //開始位置
      end: "+=3000", //終了位置 スクロール量の調整
      pin: true, //ピン留め
      scrub: true, //スクロール量に応じて動かす
      //markers: true,
    },
  });
  //文字フェードイン
  gsap.fromTo(
    ".fuwari1",
    { x: 50, autoAlpha: 0 },
    {
      x: 0,
      autoAlpha: 1,
      yoyo: true,
      scrollTrigger: {
        trigger: ".fuwari1",
        start: "top center+=10%",
      },
    }
  );
  gsap.fromTo(
    ".fuwari2",
    { x: 50, autoAlpha: 0 },
    {
      x: 0,
      autoAlpha: 1,
      scrollTrigger: {
        trigger: ".fuwari2",
        start: "top+=1200 center+=10%",
      },
    }
  );
  gsap.fromTo(
    ".fuwari3",
    { x: 50, autoAlpha: 0 },
    {
      x: 0,
      autoAlpha: 1,
      scrollTrigger: {
        trigger: ".fuwari3",
        start: "top+=2000 center+=10%",
      },
    }
  );
  //写真フェードイン
  gsap.fromTo(
    ".js-img1",
    { x: 50, autoAlpha: 0 },
    {
      x: 0,
      autoAlpha: 0.6,
      scrollTrigger: {
        trigger: ".js-img1",
        start: "center center+=10%",
      },
    }
  );
  gsap.fromTo(
    ".js-img2",
    { x: -50, autoAlpha: 0 },
    {
      x: 0,
      autoAlpha: 0.6,
      scrollTrigger: {
        trigger: ".js-img2",
        start: "center center+=10%",
      },
    }
  );
  gsap.fromTo(
    ".js-img3",
    { y: 50, autoAlpha: 0 },
    {
      y: 0,
      autoAlpha: 0.6,
      scrollTrigger: {
        trigger: ".js-img3",
        start: "center+=1200 center+=10%",
      },
    }
  );
  gsap.fromTo(
    ".js-img4",
    { y: 50, autoAlpha: 0 },
    {
      y: 0,
      autoAlpha: 0.6,
      scrollTrigger: {
        trigger: ".js-img4",
        start: "center+=1800 center+=10%",
      },
    }
  );
  gsap.fromTo(
    ".js-img5",
    { y: -50, autoAlpha: 0 },
    {
      y: 0,
      autoAlpha: 0.6,
      scrollTrigger: {
        trigger: ".js-img5",
        start: "center+=2400 center+=10%",
      },
    }
  );
  //スマホ用
} else {
  //文字フェードイン
  gsap.fromTo(
    ".fuwari1",
    { x: 50, autoAlpha: 0 },
    {
      x: 0,
      autoAlpha: 1,
      yoyo: true,
      scrollTrigger: {
        trigger: ".fuwari1",
        start: "top bottom-=20%",
      },
    }
  );
  gsap.fromTo(
    ".fuwari2",
    { x: 50, autoAlpha: 0 },
    {
      x: 0,
      autoAlpha: 1,
      yoyo: true,
      scrollTrigger: {
        trigger: ".fuwari2",
        start: "top bottom-=20%",
      },
    }
  );
  gsap.fromTo(
    ".fuwari3",
    { x: 50, autoAlpha: 0 },
    {
      x: 0,
      autoAlpha: 1,
      yoyo: true,
      scrollTrigger: {
        trigger: ".fuwari3",
        start: "top bottom-=20%",
      },
    }
  );
}

// 活動内容コンテンツフェードイン
Array.from(fywraps).map((fywrap) => {
  gsap.fromTo(
    fywrap,
    { y: 50, autoAlpha: 0 },
    {
      y: 0,
      autoAlpha: 1,
      scrollTrigger: {
        trigger: fywrap,
        start: "top center+=20%",
        //markers: true,
      },
    }
  );
});
