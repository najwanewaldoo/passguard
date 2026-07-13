# PassGuard

A lightweight Node.js CLI tool that analyzes password strength using entropy calculation, character set analysis, weak pattern detection, penalty scoring, and estimated crack time.

## Features

- Entropy-based password analysis
- Character set detection
- Password strength classification
- Common password detection
- Repeated character detection
- Sequential number detection
- Sequential letter detection
- Penalty scoring system
- Estimated password crack time
- Interactive CLI mode
- ASCII art banner

## Installation

Clone the repository:

```bash
git clone https://github.com/najwanewaldoo/passguard.git
```

Move into the project directory:

```bash
cd passguard
```

Install dependencies:

```bash
npm install
```

Run the application:

```bash
npm start
```

## Example

```text
 |  _ \ __ _ ___ ___ / ___|_   _  __ _ _ __ __| |
 | |_) / _` / __/ __| |  _| | | |/ _` | '__/ _` |
 |  __/ (_| \__ \__ \ |_| | |_| | (_| | | | (_| |
 |_|   \__,_|___/___/\____|\__,_|\__,_|_|  \__,_|

Enter your password:
```

Output:

```text
=== Analysis ===

Length            : 16
Lowercase         : true
Uppercase         : true
Numbers           : true
Symbols           : true
Character Set     : 95
Original Entropy  : 105.10 bits
Final Entropy     : 90.10 bits
Strength          : Very Strong
Estimated Crack   : More than a billion years

Warnings:
None
```

## Preview

![Preview](assets/demo.png)

## How It Works

PassGuard evaluates a password using several techniques:

- Character set analysis
- Entropy calculation
- Weak pattern detection
- Penalty scoring
- Strength classification
- Crack time estimation

## Technologies

- JavaScript
- Node.js

## License

MIT License
