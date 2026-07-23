class ProductCard extends HTMLElement {
  async connectedCallback() {
    const response = await fetch("components/product/product-card.html");
    const templateText = await response.text();

    this.innerHTML = templateText;

    this.querySelector("#card-img").src = this.getAttribute("image");
    this.querySelector("#card-img").alt = this.getAttribute("title");
    this.querySelector("#card-title").textContent = this.getAttribute("title");
    this.querySelector("#card-desc").textContent =
      this.getAttribute("description");
    this.querySelector("#card-price").textContent = this.getAttribute("price");
  }
}

customElements.define("product-card", ProductCard);
