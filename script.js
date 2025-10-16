const tocart = document.querySelectorAll('.shop-item-button')
const totalobj = document.getElementById("tot")
const cartarea = document.getElementById("WhyUseSoManyClasses")
const pbtn = document.getElementById("pbtn")

const infomap = new Map([
    ['a1', { name: 'Album 1', price: 12.99, src: "Images/Album 1.png" }],
    ['a2', { name: 'Album 2', price: 14.49, src: "Images/Album 2.png" }],
    ['a3', { name: 'Album 3', price: 9.99, src: "Images/Album 3.png" }],
    ['a4', { name: 'Album 4', price: 19.99, src: "Images/Album 4.png" }],
    ['shirt', { name: 'Shirt', price: 19.99, src: "Images/Shirt.png" }],
    ['mug', { name: 'Mug', price: 6.99, src: "Images/Cofee.png" }]
])

let total = 0

tocart.forEach((obj) => {
    obj.addEventListener('click', function () {
        const tobj = obj.id
        const fobj = infomap.get(tobj)
        if (fobj) {

            const dupe = [...cartarea.querySelectorAll(".cart-item-title")].some(c => c.textContent === fobj.name) // Returns true if its found in the array of text

            if (dupe) {
                obj.classList.add("shake", "redit")
                setTimeout(() => {
                    obj.classList.remove("shake", "redit")
                }, 500)
                return
            }

            const newr = document.createElement("div")
            newr.classList.add("cart-row")

            newr.innerHTML = `
                <div class="cart-item cart-column">
                    <img class="cart-item-image" src="${fobj.src}" width="100" height="100">
                    <span class="cart-item-title">${fobj.name}</span>
                </div>
                <span class="cart-price cart-column">$${fobj.price.toFixed(2)}</span>
                <div class="cart-quantity cart-column">
                    <input class="cart-quantity-input" type="number" value="1" min="1">
                    <button class="btn btn-danger" type="button">REMOVE</button>
                </div>
            `

            cartarea.appendChild(newr)

            total += fobj.price
            totalobj.textContent = `$${total.toFixed(2)}` // Must used to fixed to ensure no more than i = 2 digits past the decimal point. 

            newr.querySelector(".btn-danger").addEventListener("click", () => {
                const qty = parseInt(newr.querySelector(".cart-quantity-input").value) || 1 // 1 for fallback
                total -= fobj.price * qty
                if (total < 0) total = 0
                totalobj.textContent = `$${total.toFixed(2)}`
                newr.remove()
            })

            const quant = newr.querySelector(".cart-quantity-input")
            quant.addEventListener("change", (e) => {
                const old = e.target.dataset.oldValue ? parseInt(e.target.dataset.oldValue) : 1
                const qnew = parseInt(e.target.value) || 1
                total += (qnew - old) * fobj.price
                e.target.dataset.oldValue = qnew
                totalobj.textContent = `$${total.toFixed(2)}`
            })
        }
    })
})

pbtn.addEventListener('click', function () {
    cartarea.innerHTML = ''
    totalobj.innerText = '$0.00'
    total = 0
})

