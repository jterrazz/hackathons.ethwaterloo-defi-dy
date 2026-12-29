import 'jest-enzyme';
import { clearImmediate, setImmediate } from 'timers';
import { TextDecoder, TextEncoder } from 'util';
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

// jsdom no longer supplies the Node timers used by the in-memory provider.
Object.assign(global, { clearImmediate, setImmediate, TextDecoder, TextEncoder });

configure({ adapter: new Adapter() });
