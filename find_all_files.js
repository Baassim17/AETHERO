const fs = require('fs');
const path = require('path');

const chatsDir = "C:\\Users\\mbaas\\.gemini\\tmp\\ai-website-cloner-template\\chats";

function getAllFiles(dir, allFiles = []) {
  if (!fs.existsSync(dir)) return allFiles;
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getAllFiles(filePath, allFiles);
    } else if (file.endsWith('.json')) {
      allFiles.push(filePath);
    }
  });
  return allFiles;
}

const logFiles = getAllFiles(chatsDir);
const filePaths = new Set();

logFiles.forEach(logFile => {
  try {
    const data = JSON.parse(fs.readFileSync(logFile, 'utf8'));
    let turns = [];
    if (Array.isArray(data)) {
        turns = data;
    } else if (data.messages) {
        turns = data.messages;
    } else if (data.history) {
        turns = data.history;
    }

    turns.forEach(turn => {
      if (turn.toolCalls) {
        turn.toolCalls.forEach(call => {
          if (call.name && call.name.match(/write|replace/)) {
            if (call.args && call.args.file_path) {
                filePaths.add(call.args.file_path.replace(/\\/g, '/'));
            }
          }
        });
      }
    });
  } catch (err) {}
});

console.log(JSON.stringify(Array.from(filePaths).sort(), null, 2));
