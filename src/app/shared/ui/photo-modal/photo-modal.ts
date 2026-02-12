import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MediaItem } from '../../models/media';

@Component({
    selector: 'app-photo-modal',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './photo-modal.html',
    styleUrl: './photo-modal.css',
})
export class PhotoModal {
    @Input() item!: MediaItem;
    @Output() close = new EventEmitter<void>();

    onClose() {
        this.close.emit();
    }

    // Prevent closing when clicking content
    onContentClick(event: Event) {
        event.stopPropagation();
    }
}
