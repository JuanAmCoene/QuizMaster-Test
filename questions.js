// Quiz questions database organized by category and difficulty
const quizData = {
    general: [
        {
            difficulty: 'easy',
            question: 'What is the capital of France?',
            answers: ['London', 'Berlin', 'Paris', 'Madrid'],
            correct: 2
        },
        {
            difficulty: 'easy',
            question: 'How many continents are there?',
            answers: ['5', '6', '7', '8'],
            correct: 2
        },
        {
            difficulty: 'easy',
            question: 'What is the largest ocean on Earth?',
            answers: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
            correct: 3
        },
        {
            difficulty: 'medium',
            question: 'Which country has the most time zones?',
            answers: ['USA', 'Russia', 'France', 'China'],
            correct: 2
        },
        {
            difficulty: 'medium',
            question: 'What is the smallest country in the world?',
            answers: ['Monaco', 'Vatican City', 'San Marino', 'Liechtenstein'],
            correct: 1
        },
        {
            difficulty: 'medium',
            question: 'Which language has the most native speakers?',
            answers: ['English', 'Spanish', 'Mandarin Chinese', 'Hindi'],
            correct: 2
        },
        {
            difficulty: 'hard',
            question: 'What is the world\'s longest river?',
            answers: ['Amazon River', 'Nile River', 'Yangtze River', 'Mississippi River'],
            correct: 1
        },
        {
            difficulty: 'hard',
            question: 'In which year did World War I begin?',
            answers: ['1912', '1914', '1916', '1918'],
            correct: 1
        },
        {
            difficulty: 'hard',
            question: 'Which element has the chemical symbol "Au"?',
            answers: ['Silver', 'Aluminum', 'Gold', 'Argon'],
            correct: 2
        },
        {
            difficulty: 'hard',
            question: 'What is the currency of Japan?',
            answers: ['Yuan', 'Won', 'Yen', 'Rupee'],
            correct: 2
        }
    ],
    science: [
        {
            difficulty: 'easy',
            question: 'What planet is known as the Red Planet?',
            answers: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
            correct: 1
        },
        {
            difficulty: 'easy',
            question: 'How many bones are in the adult human body?',
            answers: ['186', '206', '226', '246'],
            correct: 1
        },
        {
            difficulty: 'easy',
            question: 'What gas do plants absorb from the atmosphere?',
            answers: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
            correct: 2
        },
        {
            difficulty: 'medium',
            question: 'What is the speed of light?',
            answers: ['299,792 km/s', '199,792 km/s', '399,792 km/s', '99,792 km/s'],
            correct: 0
        },
        {
            difficulty: 'medium',
            question: 'What is the largest organ in the human body?',
            answers: ['Liver', 'Brain', 'Skin', 'Heart'],
            correct: 2
        },
        {
            difficulty: 'medium',
            question: 'How many chromosomes do humans have?',
            answers: ['42', '44', '46', '48'],
            correct: 2
        },
        {
            difficulty: 'hard',
            question: 'What is the most abundant gas in Earth\'s atmosphere?',
            answers: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Argon'],
            correct: 2
        },
        {
            difficulty: 'hard',
            question: 'What is the Heisenberg Uncertainty Principle?',
            answers: [
                'Energy cannot be created or destroyed',
                'You cannot know both position and momentum precisely',
                'Every action has an equal and opposite reaction',
                'The universe is expanding'
            ],
            correct: 1
        },
        {
            difficulty: 'hard',
            question: 'What is the pH of pure water?',
            answers: ['5', '6', '7', '8'],
            correct: 2
        },
        {
            difficulty: 'hard',
            question: 'Which scientist proposed the theory of general relativity?',
            answers: ['Isaac Newton', 'Niels Bohr', 'Albert Einstein', 'Stephen Hawking'],
            correct: 2
        }
    ],
    tech: [
        {
            difficulty: 'easy',
            question: 'What does HTML stand for?',
            answers: [
                'Hyper Text Markup Language',
                'High Tech Modern Language',
                'Home Tool Markup Language',
                'Hyperlinks and Text Markup Language'
            ],
            correct: 0
        },
        {
            difficulty: 'easy',
            question: 'What does CPU stand for?',
            answers: [
                'Central Process Unit',
                'Computer Personal Unit',
                'Central Processing Unit',
                'Central Processor Unit'
            ],
            correct: 2
        },
        {
            difficulty: 'easy',
            question: 'Which company developed the iPhone?',
            answers: ['Samsung', 'Google', 'Microsoft', 'Apple'],
            correct: 3
        },
        {
            difficulty: 'medium',
            question: 'What year was the first iPhone released?',
            answers: ['2005', '2007', '2009', '2011'],
            correct: 1
        },
        {
            difficulty: 'medium',
            question: 'What does API stand for?',
            answers: [
                'Application Programming Interface',
                'Advanced Programming Integration',
                'Application Process Integration',
                'Advanced Program Interface'
            ],
            correct: 0
        },
        {
            difficulty: 'medium',
            question: 'Which programming language is known as the "language of the web"?',
            answers: ['Python', 'JavaScript', 'Java', 'C++'],
            correct: 1
        },
        {
            difficulty: 'hard',
            question: 'What does REST stand for in REST API?',
            answers: [
                'Representational State Transfer',
                'Remote Execution State Transfer',
                'Representational System Transfer',
                'Remote System Transfer'
            ],
            correct: 0
        },
        {
            difficulty: 'hard',
            question: 'Who is considered the father of Computer Science?',
            answers: ['Bill Gates', 'Steve Jobs', 'Alan Turing', 'Tim Berners-Lee'],
            correct: 2
        },
        {
            difficulty: 'hard',
            question: 'What is the time complexity of binary search?',
            answers: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
            correct: 1
        },
        {
            difficulty: 'hard',
            question: 'Which data structure uses LIFO (Last In First Out)?',
            answers: ['Queue', 'Array', 'Stack', 'Tree'],
            correct: 2
        }
    ],
    history: [
        {
            difficulty: 'easy',
            question: 'Who was the first President of the United States?',
            answers: ['Thomas Jefferson', 'George Washington', 'Abraham Lincoln', 'John Adams'],
            correct: 1
        },
        {
            difficulty: 'easy',
            question: 'In which year did World War II end?',
            answers: ['1943', '1944', '1945', '1946'],
            correct: 2
        },
        {
            difficulty: 'easy',
            question: 'Who painted the Mona Lisa?',
            answers: ['Michelangelo', 'Leonardo da Vinci', 'Raphael', 'Van Gogh'],
            correct: 1
        },
        {
            difficulty: 'medium',
            question: 'Which ancient wonder of the world still stands today?',
            answers: [
                'Hanging Gardens of Babylon',
                'Colossus of Rhodes',
                'Great Pyramid of Giza',
                'Lighthouse of Alexandria'
            ],
            correct: 2
        },
        {
            difficulty: 'medium',
            question: 'Who wrote "The Communist Manifesto"?',
            answers: ['Vladimir Lenin', 'Karl Marx', 'Joseph Stalin', 'Mao Zedong'],
            correct: 1
        },
        {
            difficulty: 'medium',
            question: 'What year did the Berlin Wall fall?',
            answers: ['1987', '1989', '1991', '1993'],
            correct: 1
        },
        {
            difficulty: 'hard',
            question: 'Who was the longest-reigning British monarch before Elizabeth II?',
            answers: ['Queen Victoria', 'King George III', 'King Henry VIII', 'Queen Elizabeth I'],
            correct: 0
        },
        {
            difficulty: 'hard',
            question: 'In which year did the French Revolution begin?',
            answers: ['1776', '1789', '1792', '1799'],
            correct: 1
        },
        {
            difficulty: 'hard',
            question: 'Who was the first person to circumnavigate the globe?',
            answers: [
                'Christopher Columbus',
                'Vasco da Gama',
                'Ferdinand Magellan',
                'James Cook'
            ],
            correct: 2
        },
        {
            difficulty: 'hard',
            question: 'What was the name of the first civilization?',
            answers: ['Egyptian', 'Roman', 'Sumerian', 'Greek'],
            correct: 2
        }
    ]
};
