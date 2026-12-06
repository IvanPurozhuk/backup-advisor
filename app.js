// Підбір типу резервного копіювання за обсягом даних і RPO
function chooseStrategy(volume, rpo) {
  if (rpo <= 1) return "Неперервне копіювання (CDP) або реплікація";
  if (volume <= 100) return "Щоденна повна копія";
  if (rpo <= 24) return "Щотижнева повна + щоденна інкрементна копія";
  return "Щотижнева повна + диференціальна копія";
}

document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();
  const volume = Number(document.getElementById("volume").value);
  const rpo = Number(document.getElementById("rpo").value);
  const days = Number(document.getElementById("days").value);
  document.getElementById("result").textContent =
    chooseStrategy(volume, rpo) + ". Зберігати копії: " + days + " дн. " +
    "Правило 3-2-1: 3 копії, 2 різні носії, 1 копія поза офісом.";
});
