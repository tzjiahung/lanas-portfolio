import { Config } from '@remotion/cli/config'

// Remotion's bundled headless Chrome hangs on this machine; the installed Chrome works.
Config.setBrowserExecutable('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
