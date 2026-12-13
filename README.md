# hacknotice-test-3

## Prerequisites

- Node.js
- npm
- MongoDB Community Edition 8.0
- MongoDB Shell (mongosh)

## Installation

Install the project dependencies:

```bash
npm install
```

### Install MongoDB (macOS)

If MongoDB is not installed, run:

```bash
brew tap mongodb/brew
brew update
brew install mongodb-community@8.0
```

## Running the Project

### 1. Start MongoDB

```bash
brew services start mongodb-community@8.0
```

### 2. Verify MongoDB is running

```bash
brew services list
```

### 3. Run the application

```bash
node index.js
```

The application connects to the local MongoDB instance:

```text
mongodb://localhost:27017
```
