import type { Preview } from '@storybook/react'; import '../src/styles.css';
const preview:Preview={parameters:{controls:{matchers:{color:/(background|color)$/i,date:/Date$/}},a11y:{test:'todo'}}}; export default preview;
