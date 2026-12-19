export function initializePropertyFilters() {
  const coluna3 = document.querySelectorAll("td:nth-child(2)");
  const coluna4 = document.querySelectorAll("td:nth-child(3)");
  
  if (coluna4.length > 1) {
    coluna4[0].innerHTML = "Seguimento";
  }
  
  // Filtra os elementos, excluindo o segundo filho
  const elementosFiltrados = Array.from(coluna3).filter(
    (celula, index) => index !== 1,
  );
  
  elementosFiltrados.forEach((celula) => {
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "chk checkbox";
    if (celula.parentElement.childElementCount > 3) {
      celula.appendChild(checkbox);
    }
  });
  
  const disableClick = () => {
    $("input[type=checkbox]").on("change", function () {
      var estaLinha = $(this);
  
      const specialActionButtons = document.querySelector(
        ".action-special-buttons",
      );
      if (this.checked >= 1) {
        specialActionButtons.style.display = "flex";
        setTimeout(function () {
          specialActionButtons.style.bottom = "0px";
        });
      }
  
      $("tr").each(function () {
        if ($(this).attr("class") !== estaLinha.closest("tr").attr("class")) {
          $(this).addClass("disableClick");
        }
      });
  
      if ($("input[type=checkbox]:checked").length === 0) {
        $("tr").removeClass("disableClick");
        specialActionButtons.style.bottom = "-150px";
        setTimeout(function () {
          specialActionButtons.style.display = "none";
        }, 1000);
      }
    });
  };
  
  disableClick();
  function saveLocalTable() {
    const tabela = document.querySelector(".ritz table.waffle");
    if (!tabela) {
      console.warn("Tabela não encontrada.");
      return;
    }
  
    const tabelaHTML = tabela.outerHTML;
  
    // Salva no sessionStorage
    sessionStorage.setItem("localTableHTML", tabelaHTML);
  
    console.log("Tabela salva no sessionStorage com sucesso.");
  }
  
  const imoveisFilterButton = document.querySelector(".imoveisFilterButton");
  const autoFilterButton = document.querySelector(".autoFilterButton");
  const onlyHousesButton = document.querySelector(".only-houses");
  const onlyCarsButton = document.querySelector(".only-cars");
  
  const introductionAnimation = document.querySelector(
    ".introduction-animation",
  );
  
  const filterOnlyHouses = () => {
    const imoveis = document.querySelectorAll(".imovel");
    imoveis.forEach((imovel) => {
      if (imovel.classList.contains("disabled")) {
        imovel.classList.remove("disabled");
        imoveisFilterButton.style.opacity = 1;
        imoveisFilterButton.style.pointerEvents = "all";
      } else {
        imovel.remove();
        imoveisFilterButton.style.opacity = 0.5;
        imoveisFilterButton.style.pointerEvents = "none";
        onlyCarsButton.style.display = "none";
      }
    });
  };
  
  const filterOnlyCars = () => {
    const auto = document.querySelectorAll(".auto");
    auto.forEach((auto) => {
      if (auto.classList.contains("disabled")) {
        auto.classList.remove("disabled");
        autoFilterButton.style.opacity = 1;
        autoFilterButton.style.pointerEvents = "all";
      } else {
        auto.remove();
        autoFilterButton.style.opacity = 0.5;
        autoFilterButton.style.pointerEvents = "none";
        onlyHousesButton.style.display = "none";
      }
    });
  };
  
  imoveisFilterButton.addEventListener("click", function () {
    saveLocalTable();
    filterOnlyCars();
    introductionAnimation.classList.add("inactive");
  });
  
  autoFilterButton.addEventListener("click", function () {
    saveLocalTable();
    filterOnlyHouses();
    introductionAnimation.classList.add("inactive");
  });
  
  function restoreLocalTable() {
    const tabelaSalva = sessionStorage.getItem("localTableHTML");
    if (!tabelaSalva) return;
  
    const container = document.querySelector(".ritz");
    if (container) {
      container.innerHTML = tabelaSalva;
    }
  }
  
  onlyCarsButton.addEventListener("click", function () {
    onlyCarsButton.style.display = "none";
    onlyHousesButton.style.display = "block";
    restoreLocalTable();
    disableClick();
    filterOnlyHouses();
    introductionAnimation.classList.add("inactive");
  });
  
  onlyHousesButton.addEventListener("click", function () {
    onlyHousesButton.style.display = "none";
    onlyCarsButton.style.display = "block";
    restoreLocalTable();
    disableClick();
    filterOnlyCars();
    introductionAnimation.classList.add("inactive");
  });
}
