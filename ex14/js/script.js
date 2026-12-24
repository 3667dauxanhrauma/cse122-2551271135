const wonders = [
  { name: "Vịnh Hạ Long", image: "ha-long-bay.jpg", description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh." },
  { name: "Hang Sơn Đoòng", image: "son-doong-cave.jpg", description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình." },
  { name: "Thác Bản Giốc", image: "ban-gioc-falls.jpg", description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng." },
  { name: "Fansipan", image: "fansipan.jpg", description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai." },
  { name: "Đồng bằng sông Cửu Long", image: "mekong-delta.jpg", description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam." },
  { name: "Động Phong Nha", image: "phong-nha-cave.jpg", description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới." }
];

const gallery = document.querySelector(".gallery");
wonders.forEach((wonder, index) => {
  const card = document.createElement("article");
  const image = document.createElement("img");
  image.src = "images/" + wonder.image;
  image.alt = wonder.name;
  const heading = document.createElement("h2");
  heading.textContent = (index + 1) + ". " + wonder.name;
  const description = document.createElement("p");
  description.textContent = wonder.description;
  card.append(image, heading, description);
  gallery.append(card);
});
