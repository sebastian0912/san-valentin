import { CommonModule } from '@angular/common';
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { MediaItem, Slide } from '../../shared/models/media';
import { NetflixRow } from '../../shared/ui/netflix-row/netflix-row';
import { TrailerOverlay } from '../../shared/ui/trailer-overlay/trailer-overlay';

@Component({
    selector: 'app-valentine',
    standalone: true,
    imports: [CommonModule, NetflixRow, TrailerOverlay],
    templateUrl: './valentine.html',
    styleUrl: './valentine.css',
})
export class ValentinePage implements OnInit, AfterViewInit {
    ready = false;
    readonly brandTitle = 'LOVEFLIX';
    readonly brandSubtitle = 'Un original de Sebastian';
    readonly partnerName = 'Mi Rapunzel';
    readonly usLabel = 'nosotros';

    readonly photoNames: string[] = [
        'WhatsApp Image 2026-02-12 at 1.37.06 AM.jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.06 AM (1).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.06 AM (2).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.06 AM (3).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.06 AM (4).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.06 AM (5).jpeg',

        'WhatsApp Image 2026-02-12 at 1.37.07 AM.jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (1).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (2).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (3).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (4).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (5).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (6).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (7).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (8).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (9).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (10).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (11).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (12).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (13).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (14).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (15).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (16).jpeg',
        'WhatsApp Image 2026-02-12 at 1.37.07 AM (17).jpeg',
    ];

    readonly photos: string[] = this.photoNames.map(n => encodeURI('/' + n));

    heroPoster = this.photos[0] ?? '';
    heroMosaic: string[] = [];

    // UI State
    trailerOpen = false;
    selected: MediaItem | null = null;
    accepted = false;

    // Data
    trailerSlides: Slide[] = [];
    rows: Array<{ title: string; items: MediaItem[] }> = [];

    constructor() { }

    private isBrowser(): boolean {
        return typeof window !== 'undefined';
    }

    ngOnInit(): void {
        this.accepted = this.isBrowser() && localStorage.getItem('loveflixAccepted') === 'true';
        this.heroMosaic = this.photos.slice(0, 6);

        const a = this.photos;

        const storySlides: Slide[] = [
            // ACTO 1 — EL INICIO (setup)
            { imageUrl: a[0], line1: 'Capítulo 1', line2: 'El día que todo empezó a tener sentido' },
            { imageUrl: a[1], line1: 'Capítulo 2', line2: `Tu risa… y yo pensando: “aquí es”` },
            { imageUrl: a[2], line1: 'Capítulo 3', line2: 'Lo simple contigo se volvió especial' },
            { imageUrl: a[3], line1: 'Capítulo 4', line2: `Sin darme cuenta, me estabas cambiando la vida` },

            // ACTO 2 — CRECER (confrontation / stakes)
            { imageUrl: a[4], line1: 'Capítulo 5', line2: 'Hubo días buenos… y días difíciles' },
            { imageUrl: a[5], line1: 'Capítulo 6', line2: `Pero en todos, mi lugar seguro eras tú` },
            { imageUrl: a[6], line1: 'Capítulo 7', line2: 'Nos volvimos equipo, sin necesidad de decirlo' },
            { imageUrl: a[7], line1: 'Capítulo 8', line2: `Y ahí entendí algo: no te cambio por nada` },

            // ACTO 3 — CERTEZA (resolution)
            { imageUrl: a[8], line1: 'Capítulo 9', line2: `Te elijo en lo bonito… y en lo real` },
            { imageUrl: a[9], line1: 'Capítulo 10', line2: `Porque te amo. Así, completo.` },
            { imageUrl: a[10], line1: 'Capítulo 11', line2: `Y no me imagino un “mañana” sin ti` },
            { imageUrl: a[11], line1: 'Capítulo 12', line2: 'Por eso hoy vengo a decirte algo…' },
        ];

        const montageSlides: Slide[] = a.slice(12, 23).map((url, i) => {
            const lines = [
                `Mi lugar favorito: contigo`,
                `Tus abrazos me calman`,
                `Tus ojos me dejan en paz`,
                `Tu voz me da hogar`,
                `Tu mano: mi suerte`,
                `Tus besos: mi fe`,
                `Tu presencia: mi calma`,
                `Tú y yo: mi plan`,
                `Gracias por existir`,
                `Te amo más de lo que digo`,
                `Siempre elijo quedarme`,
            ];
            return { imageUrl: url, line1: lines[i] ?? 'Te amo', line2: `— ${this.usLabel} ❤️` };
        });

        const questionSlide: Slide = {
            imageUrl: a[23],
            line1: `¿Me darias el privilegio y el honor de que seas por primera vez, Mi valentin ${this.partnerName}?`,
            line2: '💘',
            mode: 'question' as const,
        };

        this.trailerSlides = [...storySlides, ...montageSlides, questionSlide].filter(s => !!s.imageUrl);

        // Helper to create items
        const mk = (idx: number, kind: 'moment' | 'episode' | 'future', title: string, desc: string, tags: string[] = []): MediaItem => ({
            id: `${kind}-${idx}`,
            title,
            subtitle: kind === 'moment' ? 'Momento' : kind === 'episode' ? 'Episodio' : 'Futuro',
            description: desc,
            imageUrl: this.photos[idx % this.photos.length],
            kind,
            tags
        });

        const row1 = [
            mk(0, 'moment', 'E01 — El inicio', 'Ese día en que empecé a mirarte distinto.', ['Acto I']),
            mk(1, 'moment', 'E02 — Tu risa', 'Tu risa se me quedó viviendo en la cabeza.', ['Acto I']),
            mk(2, 'moment', 'E03 — Lo simple', 'Conmigo, lo normal… contigo es magia.', ['Acto I']),
            mk(3, 'moment', 'E04 — La señal', 'Sin buscarlo, me empezaste a hacer hogar.', ['Acto I']),

            mk(4, 'moment', 'E05 — Los días reales', 'No todo fue perfecto… pero fue nuestro.', ['Acto II']),
            mk(5, 'moment', 'E06 — Mi paz', 'En los días pesados, tú fuiste mi calma.', ['Acto II']),
            mk(6, 'moment', 'E07 — Equipo', 'Aprendimos a ser equipo: con amor y con paciencia.', ['Acto II']),
            mk(7, 'moment', 'E08 — Elegirte', 'Ahí entendí que yo te elijo. Siempre.', ['Acto II']),

            mk(8, 'moment', 'E09 — Lo que siento', 'Te amo con hechos, con detalles, con presencia.', ['Acto III']),
            mk(9, 'moment', 'E10 — Mi certeza', 'No es un “me gustas”. Es un “me quedo”.', ['Acto III']),
            mk(10, 'moment', 'E11 — Mi futuro', 'Cuando pienso en mañana… pienso en ti.', ['Acto III']),
            mk(11, 'moment', 'E12 — La pregunta', 'Hoy solo quiero que lo sepas: eres mi vida.', ['Acto III']),
        ];

        const row2 = [
            mk(12, 'episode', 'E13 — Planes', 'Planes bonitos contigo.', ['Futuro']),
            mk(13, 'episode', 'E14 — Complicidad', 'Nuestra forma de ser equipo.', ['Equipo']),
            mk(14, 'episode', 'E15 — Calma', 'Tu calma también me calma.', ['Calma']),
            mk(15, 'episode', 'E16 — Aventura', 'Lo que sea, pero contigo.', ['Aventura']),
            mk(16, 'episode', 'E17 — Sonrisas', 'Tu risa me cambia el día.', ['Sonrisa']),
            mk(17, 'episode', 'E18 — Historia', 'Una historia que quiero seguir.', ['Historia']),
            mk(18, 'episode', 'E19 — Corazón', 'Aquí estoy, con todo mi amor.', ['Amor']),
            mk(19, 'episode', 'E20 — Cerquita', 'Cerquita es mi lugar favorito.', ['Cerquita']),
        ];

        const row3 = [
            mk(20, 'future', 'Especial San Valentín', 'Una cita bonita, sin prisa… nosotros.', ['14F']),
            mk(21, 'future', 'Post-créditos', 'Te tengo una pregunta importante.', ['Post']),
            mk(22, 'future', 'Promesa', 'Te cuido, te elijo, te amo.', ['Promesa']),
            mk(23, 'future', 'Final', '¿Me haces el honor de ser mi San Valentín?', ['Pregunta']),
        ];

        this.rows = [
            { title: 'Momentos que repetiría mil veces', items: row1 },
            { title: 'Episodios favoritos', items: row2 },
            { title: 'Especial San Valentín', items: row3 },
        ];
    }

    ngAfterViewInit() {
        if (this.isBrowser()) {
            setTimeout(() => this.ready = true, 100);
        }
    }

    // Actions
    openTrailer() {
        this.trailerOpen = true;
    }

    closeTrailer() {
        this.trailerOpen = false;
    }

    async onTrailerAccepted(obvio: boolean) {
        if (!this.isBrowser()) return;

        this.trailerOpen = false;
        this.accepted = true;
        localStorage.setItem('loveflixAccepted', 'true');

        this.launchConfetti(true);

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async launchConfetti(extreme: boolean) {
        if (!this.isBrowser()) return;

        const mod = await import('canvas-confetti');
        const confetti = mod.default;

        const duration = 3000;
        const end = Date.now() + duration;

        const frame = () => {
            confetti({
                particleCount: extreme ? 5 : 2,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff0000', '#ffccd5']
            });
            confetti({
                particleCount: extreme ? 5 : 2,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff0000', '#ffccd5']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        };

        frame();

        if (extreme) {
            // Extra blast
            setTimeout(() => {
                confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
            }, 500);
        }
    }

    openInfo(item: MediaItem) {
        this.selected = item;
    }

    closeInfo() {
        this.selected = null;
    }

    resetAcceptance(): void {
        if (!this.isBrowser()) return;
        this.accepted = false;
        localStorage.removeItem('loveflixAccepted');
    }
}
