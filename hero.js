

$(document).ready(function () {
  $('.hero').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: true,
    arrows: false
  });
});


$(document).ready(function () {
  $('.news-inner').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 }
      }
    ]
  });
});


$(document).ready(function () {
  $('.testimonial-inner').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2000
  });
});



$(document).ready(function () {
  $('.expert-slider').slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    dots: false,
    arrows: false,
    infinite: true,
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 }
      }
    ]
  });
});


$(document).ready(function () {
  $('.project-detail-inner').slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    dots: false,
    arrows: true,
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 }
      }
    ]
  });
});


$(document).ready(function () {
  $('.related-inner').slick({
    infinite: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: false,
    arrows: true,
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 }
      }
    ]
  });
});



$(document).ready(function () {
    $('.slider-for').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        fade: true,
        asNavFor: '.slider-nav'
    });

    $('.slider-nav').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        asNavFor: '.slider-for',
        dots: false,
        arrows: false,
        focusOnSelect: true,
        infinite: false,
        variableWidth: true /* Keeps thumbnails side-by-side at 95px each */
    });
});






// Range Slider

class RangeSlider {
   constructor(rangeElement, min, max, fn) {
      this.range = rangeElement
      this.min = min
      this.max = max
      this.handles = [...this.range.querySelectorAll(".handle")]
      this.startPos = 0;
      this.activeHandle;
      this.back = false
      this.fn = fn

      this.handles.forEach(handle => {
         handle.addEventListener("mousedown", this.startMove.bind(this))
         handle.addEventListener("touchstart", this.startMoveTouch.bind(this))
      })

      window.addEventListener("mouseup", this.stopMove.bind(this))
      window.addEventListener("touchend", this.stopMove.bind(this))
      window.addEventListener("touchcancel", this.stopMove.bind(this))
      window.addEventListener("touchleave", this.stopMove.bind(this))

      this.rangeRect = this.range.offsetWidth

      this.position = {
         x1: 0,
         x2: this.rangeRect - 8
      }

      this.values = {
         min: this.min,
         max: this.max
      }

      this.range.style.setProperty("--x-1", `${this.position.x1}px`);
      this.range.style.setProperty("--x-2", `${this.position.x2}px`);

      this.helper = [this.handles[0].querySelector('span'), this.handles[1].querySelector('span')]

      this.helper[0].textContent = this.min
      this.helper[1].textContent = this.max

      css(this.helper[0], {
         left: `-${this.helper[0].offsetWidth / 2 - 8}px`
      })
      css(this.helper[1], {
         left: `-${this.helper[1].offsetWidth / 2 - 8}px`
      })
   }

   defaultValue() {
      this.position = {
         x1: 0,
         x2: this.rangeRect - 8
      }

      this.values = {
         min: this.min,
         max: this.max
      }

      this.helper[0].textContent = this.min
      this.helper[1].textContent = this.max

      this.range.style.setProperty("--x-1", `${this.position.x1}px`);
      this.range.style.setProperty("--x-2", `${this.position.x2}px`);

      css(this.helper[0], {
         left: `-${this.helper[0].offsetWidth / 2 - 8}px`
      })
      css(this.helper[1], {
         left: `-${this.helper[1].offsetWidth / 2 - 8}px`
      })

      this.fn('start', this.values)
   }

   startMoveTouch(e) {
      const handleRect = e.target.getBoundingClientRect()
      this.startPos = e.touches[0].clientX - handleRect.x;
      this.activeHandle = e.target;
      this.moveTouchListener = this.moveTouch.bind(this)
      window.addEventListener("touchmove", this.moveTouchListener);
   }
   startMove(e) {
      this.startPos = e.offsetX;
      this.activeHandle = e.target;
      this.moveListener = this.move.bind(this)
      window.addEventListener("mousemove", this.moveListener);
   }
   moveTouch(e) {
      this.move({clientX: e.touches[0].clientX})
   }
   move(e) {
      const isLeft = this.activeHandle.classList.contains("left")

      const property = isLeft ? "--x-1" : "--x-2";
      const parentRect = this.range.getBoundingClientRect();
      const handleRect = this.activeHandle.getBoundingClientRect();
      let newX = e.clientX - parentRect.x - this.startPos;

      if(isLeft) {
         const otherX = parseInt(this.range.style.getPropertyValue("--x-2"));
         newX = Math.min(newX, otherX - handleRect.width)
         newX = Math.max(newX, 0 - handleRect.width/2)
      } else {
         const otherX = parseInt(this.range.style.getPropertyValue("--x-1"));
         newX = Math.max(newX, otherX + handleRect.width)
         newX = Math.min(newX, parentRect.width - handleRect.width/2)
      }

      const result = this.calcHandleValue((newX + handleRect.width/2) / parentRect.width)

      this.activeHandle.querySelector('span').textContent = result
      this.values[isLeft ? 'min' : 'max'] = result
      this.range.style.setProperty(property, newX + "px");
      this.position[property.split('-').join('')] = newX

      const otherHandle = this.activeHandle.dataset.pos === 'left' ? this.helper[1].offsetWidth : this.helper[0].offsetWidth

      if (this.values.max === this.max && this.values.min === this.min) {
         this.fn('start', this.values)
      } else {
         this.fn('work', this.values)
      }

      if (this.position.x2 - this.position.x1 > (this.activeHandle.offsetWidth / 2) + (otherHandle / 2) + 10) {
         css(this.activeHandle.querySelector('span'), {
            left: `-${this.activeHandle.querySelector('span').offsetWidth / 2 - 8}px`,
            right: 'auto'
         })

         if (this.back) {
            css(this.helper[this.activeHandle.dataset.pos === 'left' ? 1 : 0], {
               left: `-${this.activeHandle.querySelector('span').offsetWidth / 2 - 8}px`,
               right: 'auto'
            })

            this.back = false
         }
      } else {
         this.back = true
         css(this.helper[0], {
            left: `-${this.helper[0].offsetWidth / 2 + this.helper[1].offsetWidth / 4}px`
         })
         css(this.helper[1], {
            left: 'auto',
            right: `-${this.helper[0].offsetWidth / 2 + this.helper[1].offsetWidth / 4}px`
         })
      }
   }
   calcHandleValue(percentage) {
      return Math.round(percentage * (this.max - this.min) + this.min)
   }
   stopMove() {
      window.removeEventListener("mousemove", this.moveListener);
      window.removeEventListener("touchmove", this.moveTouchListener);
   }
}

const $filterDualRange = document.body.querySelector('[data-dualRange]')

const Range = new RangeSlider($filterDualRange, 20, 70, (state, val) => {})

function css(el, styles = {}) {
   Object.assign(el.style, styles)
}



// Range Slider