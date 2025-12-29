# Contributing to Universal Insurance Platform

Thank you for your interest in contributing! This is a learning-in-public project, and we welcome contributions from developers of all skill levels.

## 🚀 Getting Started

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/yourusername/universal-insurance-platform.git
   cd universal-insurance-platform
   ```
3. **Set up the development environment** (see README.md)
4. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 🛠️ Development Setup

### Frontend
```bash
pnpm install
pnpm dev
```

### Backend
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000
```

## 📝 Contribution Guidelines

### Code Style
- **Frontend**: Follow Next.js and React best practices
- **Backend**: Follow PEP 8 for Python code
- **Commits**: Use conventional commit messages

### Areas for Contribution

#### 🎨 Frontend
- UI/UX improvements
- New dashboard components
- 3D animations and effects
- Mobile responsiveness
- Accessibility improvements

#### ⚡ Backend
- API endpoint optimizations
- Database query improvements
- New authentication features
- Error handling enhancements
- Performance optimizations

#### 🤖 AI/ML
- Field mapping algorithms
- Confidence scoring improvements
- New embedding models
- RAG pipeline enhancements
- Data preprocessing

#### 📊 Data
- New insurance provider integrations
- Schema standardization
- Data validation rules
- Regional coverage expansion
- Field categorization

#### 📚 Documentation
- API documentation
- Setup guides
- Architecture diagrams
- Code comments
- Tutorial content

## 🐛 Bug Reports

When reporting bugs, please include:
- **Environment**: OS, Node.js version, Python version
- **Steps to reproduce**
- **Expected behavior**
- **Actual behavior**
- **Screenshots** (if applicable)
- **Error messages** (full stack trace)

## 💡 Feature Requests

For new features:
- **Use case**: Why is this needed?
- **Proposed solution**: How should it work?
- **Alternatives**: Other approaches considered?
- **Additional context**: Screenshots, mockups, etc.

## 🔄 Pull Request Process

1. **Update documentation** if needed
2. **Add tests** for new functionality
3. **Ensure all tests pass**
4. **Update the README** if needed
5. **Request review** from maintainers

### PR Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests pass locally
- [ ] Added new tests
- [ ] Manual testing completed

## Screenshots
(if applicable)
```

## 🏗️ Project Structure

```
universal-insurance-platform/
├── app/                    # Next.js pages
├── components/             # React components
├── backend/
│   ├── app/               # FastAPI application
│   ├── data/              # Insurance data
│   ├── scripts/           # Utility scripts
│   └── services/          # AI services
└── docs/                  # Documentation
```

## 🧪 Testing

### Frontend
```bash
pnpm test
```

### Backend
```bash
cd backend
python -m pytest
```

## 📋 Code Review Checklist

- [ ] Code follows project conventions
- [ ] Tests are included and passing
- [ ] Documentation is updated
- [ ] No sensitive data in commits
- [ ] Performance impact considered
- [ ] Security implications reviewed

## 🌟 Recognition

Contributors will be:
- Listed in the README
- Mentioned in release notes
- Credited in documentation
- Featured in social media updates

## 📞 Getting Help

- **GitHub Discussions**: For questions and ideas
- **Issues**: For bugs and feature requests
- **Twitter**: [@yourusername](https://twitter.com/yourusername) for quick questions

## 📜 Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Help others learn and grow
- Celebrate diverse perspectives
- Maintain a positive environment

---

**Happy Contributing!** 🚀

This project is about learning in public and building something amazing together. Every contribution, no matter how small, makes a difference.