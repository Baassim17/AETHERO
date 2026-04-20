const fs = require('fs');
const path = require('path');

const chatsDir = "C:\\Users\\mbaas\\.gemini\\tmp\\ai-website-cloner-template\\chats";
const workspaceDir = __dirname;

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
const fileContents = {};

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
      const timestamp = new Date(turn.timestamp || 0).getTime();
      if (turn.toolCalls) {
        turn.toolCalls.forEach(call => {
          if (call.name === 'write_file' || call.name === 'replace') {
            let filePath = call.args.file_path.replace(/\\/g, '/');
            
            // Normalize absolute paths to relative if possible
            const normalizedWorkspace = workspaceDir.replace(/\\/g, '/');
            if (filePath.startsWith(normalizedWorkspace)) {
                filePath = filePath.substring(normalizedWorkspace.length + 1);
            }
            
            // Ignore non-src files and script files
            if (!filePath.startsWith('src/') && !filePath.startsWith('next.config') && !filePath.endsWith('.ts') && !filePath.endsWith('.tsx')) {
                // If it's something like package.json or tailwind.config we might want it, but usually src is best
                if (!['package.json', 'tailwind.config.js', 'postcss.config.js', 'tsconfig.json'].includes(filePath)) {
                    return;
                }
            }

            let content = null;
            if (call.name === 'write_file') {
              content = call.args.content;
            } else if (call.name === 'replace' && call.resultDisplay && call.resultDisplay.newContent) {
              content = call.resultDisplay.newContent;
            }
            
            if (content) {
              if (!fileContents[filePath] || fileContents[filePath].timestamp < timestamp) {
                fileContents[filePath] = { content, timestamp };
              }
            }
          }
        });
      }
    });
  } catch (err) {}
});

Object.keys(fileContents).forEach(filePath => {
  const fullPath = path.join(workspaceDir, filePath);
  const dir = path.dirname(fullPath);
  
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(fullPath, fileContents[filePath].content);
  console.log(`Recovered ${filePath} (Timestamp: ${new Date(fileContents[filePath].timestamp).toISOString()})`);
});
