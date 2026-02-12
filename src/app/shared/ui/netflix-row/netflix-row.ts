import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MediaItem } from '../../models/media';

@Component({
    selector: 'app-netflix-row',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './netflix-row.html',
    styleUrl: './netflix-row.css',
})
export class NetflixRow {
    @Input() title = '';
    @Input() items: MediaItem[] = [];
    @Output() itemClick = new EventEmitter<MediaItem>();

    onItemClick(item: MediaItem) {
        this.itemClick.emit(item);
    }
}
