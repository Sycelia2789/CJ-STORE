import { spawn } from 'node:child_process';

const cypressCommand = process.platform === 'win32' ? 'cypress.cmd' : 'cypress';
const env = { ...process.env };
delete env.ELECTRON_RUN_AS_NODE;

const child = spawn(cypressCommand, process.argv.slice(2), {
  env,
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

child.on('error', (error) => {
  console.error(`Impossible de démarrer Cypress : ${error.message}`);
  process.exitCode = 1;
});

child.on('exit', (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  else process.exitCode = code ?? 1;
});
