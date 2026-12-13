import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium-min';

export async function getPuppeteerOptions() {
  const isServerlessLinux =
    Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) ||
    (process.env.NODE_ENV === 'production' && process.platform === 'linux');

  if (isServerlessLinux) {
    const packArch = process.arch === 'arm64' ? 'arm64' : 'x64';
    const remotePackUrl =
      process.env.CHROMIUM_REMOTE_EXEC_PATH ||
      `https://github.com/Sparticuz/chromium/releases/download/v143.0.4/chromium-v143.0.4-pack.${packArch}.tar`;

    return {
      args: [
        ...chromium.args,
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
      ],
      defaultViewport: { width: 1280, height: 720 },
      executablePath: await chromium.executablePath(remotePackUrl),
      headless: 'shell' as const,
      ignoreHTTPSErrors: true,
    };
  }

  const localExecutablePath =
    process.env.PUPPETEER_EXECUTABLE_PATH ||
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

  return {
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
    ],
    executablePath: localExecutablePath,
    headless: true,
  };
}

