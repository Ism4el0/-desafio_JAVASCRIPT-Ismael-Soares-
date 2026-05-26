
//carousel

//Array storage class
let carouselArr = [];


//class Carousel
class Carousel {

    constructor(image, title, url) {
        this.image = image;
        this.title = title;
        this.url = url;
    }
      
    static Start(arr){
        if(arr){
            if(arr.length > 0){
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel._data = arr; // Armazena o array para uso no Next
                
                Carousel.CreateDots();
                Carousel.Show(0);
                Carousel.ResetInterval();
            }
        } else {
            throw "Method Start need a Array Variable.";
        }
    }

    static ResetInterval() {
        if (Carousel._interval) {
            clearInterval(Carousel._interval);
        }
        Carousel._interval = setInterval(function(){ Carousel.Next(); }, 4000);
    }

    static CreateDots() {
        const dotsContainer = document.querySelector(".carousel-dots");
        if (dotsContainer) {
            dotsContainer.innerHTML = "";
            for (let i = 0; i < Carousel._size; i++) {
                const dot = document.createElement("span");
                dot.classList.add("dot");
                dot.onclick = () => Carousel.GoTo(i);
                dotsContainer.appendChild(dot);
            }
        }
    }

    static UpdateDots(index) {
        const dots = document.querySelectorAll(".dot");
        dots.forEach((dot, i) => {
            if (i === index) {
                dot.classList.add("active");
            } else {
                dot.classList.remove("active");
            }
        });
    }

    static Show(index) {
        // Obtém os elementos do DOM
        const divCarousel = document.getElementById("Carousel");
        const divTitle = document.getElementById("carousel-title");

        if (divCarousel && divTitle) {
            // Pega o item atual da sequência
            const item = Carousel._data[index];

            // Altera o conteúdo da imagem (injetando o link e a tag img)
            divCarousel.innerHTML = `<a href="${item.url}"><img src="${item.image}" alt="${item.title}" class="img-produto"></a>`;
            
            // Injeta o texto na div de título
            divTitle.innerHTML = item.title;

            // Atualiza os pontos
            Carousel.UpdateDots(index);
            
            // Sincroniza a sequência
            Carousel._sequence = index;
        }
    }

    static Next(){
        let nextIndex = Carousel._sequence + 1;
        if (nextIndex >= Carousel._size) {
            nextIndex = 0;
        }
        Carousel.Show(nextIndex);
        Carousel.ResetInterval();
    }

    static Prev(){
        let prevIndex = Carousel._sequence - 1;
        if (prevIndex < 0) {
            prevIndex = Carousel._size - 1;
        }
        Carousel.Show(prevIndex);
        Carousel.ResetInterval();
    }

    static GoTo(index) {
        Carousel.Show(index);
        Carousel.ResetInterval();
    }
};
