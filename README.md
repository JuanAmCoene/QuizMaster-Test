# 🎯 Quiz Master

An interactive quiz game application featuring multiple categories, difficulty levels, and a countdown timer. Built with vanilla JavaScript, HTML5, and CSS3.

![Status](https://img.shields.io/badge/Status-Complete-success)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

## 🎮 Features

- **4 Quiz Categories**: General Knowledge, Science & Nature, Technology, and History
- **3 Difficulty Levels**: Easy, Medium, and Hard questions
- **Countdown Timer**: 30 seconds per question with visual warning
- **Score Tracking**: Real-time score updates as you play
- **Progress Bar**: Visual indication of quiz progress
- **Instant Feedback**: Immediate answer validation with color coding
- **Detailed Results**: Comprehensive statistics with performance feedback
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations**: Polished UI with engaging transitions

## 🚀 Demo

Simply open `index.html` in your web browser to start playing!

## 📋 How to Play

1. **Select a Category**: Choose from General Knowledge, Science, Technology, or History
2. **Pick Difficulty**: Select Easy, Medium, or Hard based on your confidence
3. **Start Quiz**: Click "Start Quiz" to begin
4. **Answer Questions**: You have 30 seconds per question
5. **View Results**: See your score, accuracy, and performance feedback

## 🎯 Question Bank

- **40 Total Questions** across all categories
- **10 Questions per Category**:
  - General Knowledge: World geography, languages, and facts
  - Science & Nature: Physics, biology, chemistry, and space
  - Technology: Programming, computers, and tech history
  - History: World events, figures, and civilizations

## 💻 Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with flexbox, grid, and animations
- **JavaScript (ES6+)**: Game logic, DOM manipulation, and timer functionality
- **No Dependencies**: Pure vanilla JavaScript - no frameworks or libraries

## 📁 Project Structure

```
quiz-master/
├── index.html          # Main HTML file
├── styles.css          # All styling and animations
├── app.js              # Quiz game logic and functionality
├── questions.js        # Question database
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## 🎨 Design Features

- **Gradient Background**: Modern purple gradient theme
- **Card-Based Layout**: Clean, organized interface
- **Color-Coded Feedback**: 
  - ✅ Green for correct answers
  - ❌ Red for incorrect answers
  - 🟡 Yellow warning for low time
- **Smooth Animations**: Fade-ins, bounces, and hover effects
- **Mobile Responsive**: Adapts to all screen sizes

## 🔧 Technical Highlights

### Timer System
```javascript
- 30-second countdown per question
- Visual warning at 10 seconds
- Auto-submit when time expires
```

### Score Calculation
```javascript
- Tracks correct answers in real-time
- Calculates percentage score
- Provides performance-based feedback
```

### Question Randomization
```javascript
- Random question selection from pool
- Prevents repetition in same session
- Difficulty-based filtering
```

## 📊 Performance Ratings

- **90-100%**: 🏆 Outstanding - You're an expert!
- **70-89%**: 🎉 Great Job - Excellent knowledge!
- **50-69%**: 👍 Good Effort - Keep learning!
- **0-49%**: 📚 Keep Learning - Try again!

## 🚀 Future Enhancements

- [ ] Add more question categories (Sports, Movies, Music)
- [ ] Implement high score leaderboard with local storage
- [ ] Add sound effects and background music toggle
- [ ] Create multiplayer mode
- [ ] Integrate external quiz API for unlimited questions
- [ ] Add user accounts and progress tracking
- [ ] Share results on social media
- [ ] Add hints or lifelines (50/50, skip, etc.)

## 📝 Adding Your Own Questions

Edit `questions.js` to add more questions:

```javascript
{
    difficulty: 'easy',
    question: 'Your question here?',
    answers: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
    correct: 0  // Index of correct answer (0-3)
}
```

## 🎓 Learning Outcomes

This project demonstrates:
- **DOM Manipulation**: Dynamic content updates and event handling
- **State Management**: Tracking game state across multiple screens
- **Timer Implementation**: setInterval and clearInterval usage
- **Array Methods**: filter, map, sort, slice for data manipulation
- **Responsive Design**: Mobile-first CSS with media queries
- **User Experience**: Feedback, animations, and intuitive navigation

## 🌐 Deployment

This is a static web application. Deploy easily to:
- **GitHub Pages**: Push to GitHub and enable Pages in settings
- **Netlify**: Drag and drop the folder
- **Vercel**: Connect your Git repository
- **Any Static Host**: Upload all files to web server

### Quick GitHub Pages Deployment

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit: Quiz Master"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR-USERNAME/quiz-master.git
git branch -M main
git push -u origin main

# Enable GitHub Pages in repository settings
```

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Created as a portfolio project to demonstrate front-end development skills.

## 🤝 Contributing

Feel free to fork this project and add your own features! Suggestions and feedback are welcome.

---

**⭐ If you enjoyed this quiz game, please consider starring the repository!**

**🎮 Ready to test your knowledge? Open index.html and start playing!**
