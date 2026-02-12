import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Slide } from '../../models/media';

@Component({
    selector: 'app-trailer-overlay',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './trailer-overlay.html',
    styleUrl: './trailer-overlay.css',
})
export class TrailerOverlay implements OnInit, OnDestroy {
    @Input() slides: Slide[] = [];
    @Output() close = new EventEmitter<void>();
    @Output() accepted = new EventEmitter<boolean>(); // true = accepted

    currentSlideIndex = 0;
    intervalId: any;
    isPlaying = true;

    get currentSlide(): Slide | undefined {
        return this.slides[this.currentSlideIndex];
    }

    ngOnInit(): void {
        this.startSlideshow();
    }

    ngOnDestroy(): void {
        this.stopSlideshow();
    }

    startSlideshow() {
        this.stopSlideshow();
        this.isPlaying = true;
        this.intervalId = setInterval(() => {
            this.nextSlide();
        }, 5000); // 5 seconds per slide
    }

    stopSlideshow() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        this.isPlaying = false;
    }

    nextSlide() {
        if (this.currentSlide?.mode === 'question') {
            this.stopSlideshow();
            return;
        }

        if (this.currentSlideIndex < this.slides.length - 1) {
            this.currentSlideIndex++;
        } else {
            this.stopSlideshow(); // End of slideshow
        }
    }

    previousSlide() {
        if (this.currentSlideIndex > 0) {
            this.currentSlideIndex--;
            this.startSlideshow(); // Restart timer
        }
    }

    onAccept(obvio: boolean) {
        this.accepted.emit(obvio);
    }

    onClose() {
        this.close.emit();
    }
}
