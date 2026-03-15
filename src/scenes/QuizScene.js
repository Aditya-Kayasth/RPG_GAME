import Phaser from 'phaser';

/**
 * A quiz scene that overlays the paused gameplay with a historical question
 * about Chhatrapati Shivaji Maharaj.
 */
export class QuizScene extends Phaser.Scene {
    constructor() {
        super({ key: 'QuizScene' });

        this.questionBank = [
            {
                question: 'Which fort was the first to be\ncaptured by Shivaji Maharaj\nat the age of 16?',
                options: ['Torna', 'Raigad', 'Sinhagad', 'Pratapgad'],
                answer: 'Torna',
            },
            {
                question: "What was the name of\nShivaji Maharaj's mother?",
                options: ['SaiBai', 'Soyarabai', 'Jijabai', 'Putalabai'],
                answer: 'Jijabai',
            },
            {
                question: 'In which year was Shivaji Maharaj\ncrowned as Chhatrapati?',
                options: ['1665', '1674', '1680', '1659'],
                answer: '1674',
            },
            {
                question: 'Which treaty did Shivaji Maharaj\nsign with Jai Singh I in 1665?',
                options: ['Treaty of Bassein', 'Treaty of Purandar', 'Treaty of Salbai', 'Treaty of Pune'],
                answer: 'Treaty of Purandar',
            },
            {
                question: 'What was the title of the council\nof eight ministers formed by\nShivaji Maharaj?',
                options: ['Navaratna', 'Ashta Pradhan', 'Panchayat', 'Mandal'],
                answer: 'Ashta Pradhan',
            },
            {
                question: 'Who was the trusted commander who\nsacrificed his life at the\nBattle of Sinhagad?',
                options: ['Baji Prabhu', 'Netaji Palkar', 'Tanaji Malusare', 'Prataprao Gujar'],
                answer: 'Tanaji Malusare',
            },
            {
                question: "What was the name of\nShivaji Maharaj's legendary sword?",
                options: ['Bhavani', 'Shamsheer', 'Khanda', 'Zulfiqar'],
                answer: 'Bhavani',
            },
            {
                question: 'Which Mughal emperor imprisoned\nShivaji Maharaj in Agra?',
                options: ['Akbar', 'Jahangir', 'Shah Jahan', 'Aurangzeb'],
                answer: 'Aurangzeb',
            },
            {
                question: 'At which temple did Shivaji Maharaj\ntake the oath of Swarajya?',
                options: ['Bhavani Mata', 'Rohideshwar', 'Tulja Bhavani', 'Khandoba'],
                answer: 'Rohideshwar',
            },
            {
                question: "Who was the chief of Shivaji\nMaharaj's intelligence network?",
                options: ['Bahirji Naik', 'Hiroji Indalkar', 'Moropant Pingle', 'Hambirrao Mohite'],
                answer: 'Bahirji Naik',
            },
            {
                question: 'What weapon did Shivaji Maharaj\nuse to defeat Afzal Khan?',
                options: ['Spear', 'Bows & Arrows', 'Wagh Nakh', 'Dagger'],
                answer: 'Wagh Nakh',
            },
            {
                question: 'Which fort was known as the\ncapital of the Maratha Empire?',
                options: ['Shivneri', 'Rajgad', 'Raigad', 'Panhala'],
                answer: 'Raigad',
            },
            {
                question: "What does the term 'Chhatrapati'\nroughly translate to?",
                options: ['Supreme Sovereign', 'Mountain Rat', 'Great Warrior', 'King of Kings'],
                answer: 'Supreme Sovereign',
            },
            {
                question: 'Who was the spiritual guru\nof Shivaji Maharaj?',
                options: ['Sant Dnyaneshwar', 'Samarth Ramdas', 'Sant Eknath', 'Sant Namdev'],
                answer: 'Samarth Ramdas',
            },
            {
                question: 'Shivaji Maharaj is widely considered\nthe Father of the Indian...',
                options: ['Army', 'Air Force', 'Navy', 'Artillery'],
                answer: 'Navy',
            },
            {
                question: 'Which fort did Murarbaji Deshpande\ndefend bravely against Diler Khan?',
                options: ['Purandar', 'Lohagad', 'Kalyan', 'Kondhana'],
                answer: 'Purandar',
            },
            {
                question: 'What was the guerrilla warfare\ntactic used by the Marathas called?',
                options: ['Blitzkrieg', 'Ganimi Kava', 'Chakravyuha', 'Siege'],
                answer: 'Ganimi Kava',
            },
            {
                question: "What was the name of\nShivaji Maharaj's father?",
                options: ['Maloji Raje', 'Shahaji Raje', 'Sambhaji Raje', 'Vyankoji Raje'],
                answer: 'Shahaji Raje',
            },
            {
                question: 'Which general was sent by the\nAdilshahi dynasty to capture\nShivaji Maharaj at Pratapgad?',
                options: ['Shaista Khan', 'Afzal Khan', 'Siddi Jauhar', 'Diler Khan'],
                answer: 'Afzal Khan',
            },
            {
                question: 'In which year was\nShivaji Maharaj born?',
                options: ['1627', '1630', '1645', '1650'],
                answer: '1630',
            },
        ];
    }

    create(data) {
        const { onWin, onLose } = data;
        const { width, height } = this.cameras.main;
        const cx = width / 2;
        const cy = height / 2;

        // Semi-transparent dark overlay
        this.add.rectangle(cx, cy, width, height, 0x000000, 0.75);

        // Pick a random question
        const q = Phaser.Utils.Array.GetRandom(this.questionBank);

        // Question text
        this.add
            .text(cx, cy - 160, q.question, {
                fontSize: '18px',
                fontFamily: '"Press Start 2P"',
                fill: '#FFD700',
                stroke: '#000000',
                strokeThickness: 4,
                align: 'center',
                wordWrap: { width: width * 0.8 },
            })
            .setOrigin(0.5, 0.5);

        // Render option buttons
        const optionStartY = cy - 20;
        const optionSpacing = 55;

        q.options.forEach((option, index) => {
            const btnY = optionStartY + index * optionSpacing;

            // Button background
            const bg = this.add
                .rectangle(cx, btnY, width * 0.7, 42, 0x1a1a2e, 1)
                .setStrokeStyle(2, 0xffd700)
                .setInteractive({ useHandCursor: true });

            // Button label
            const label = this.add
                .text(cx, btnY, option, {
                    fontSize: '14px',
                    fontFamily: '"Press Start 2P"',
                    fill: '#ffffff',
                    align: 'center',
                })
                .setOrigin(0.5, 0.5);

            // Hover effect
            bg.on('pointerover', () => {
                bg.setFillStyle(0x3a3a5e);
                label.setStyle({ fill: '#FFD700' });
            });
            bg.on('pointerout', () => {
                bg.setFillStyle(0x1a1a2e);
                label.setStyle({ fill: '#ffffff' });
            });

            bg.on('pointerdown', () => {
                if (option === q.answer) {
                    onWin && onWin();
                } else {
                    onLose && onLose();
                }
                this.scene.stop();
            });
        });
    }
}
