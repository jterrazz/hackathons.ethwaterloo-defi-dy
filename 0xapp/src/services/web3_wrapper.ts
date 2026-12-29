import { SupportedProvider, Web3Wrapper } from '@0x/web3-wrapper';
import Fortmatic from 'fortmatic';
import Web3 from 'web3';

import { sleep } from '../util/sleep';

let web3Wrapper: Web3Wrapper | null = null;

const wrapProvider = (provider: Web3['currentProvider']): Web3Wrapper | null => {
    if (!provider || typeof provider === 'string') {
        return null;
    }
    // The injected provider and Web3 have different type declarations for the same JSON-RPC transport.
    return new Web3Wrapper(provider as SupportedProvider);
};

export const isMetamaskInstalled = (): boolean => {
    const { ethereum, web3 } = window;
    return ethereum || web3;
};

export const initializeWeb3Wrapper = async (): Promise<Web3Wrapper | null> => {
    if (web3Wrapper) {
        return web3Wrapper;
    }

    const fm = new Fortmatic('pk_test_7416A3AF50E1CF5E', 'ropsten');
    const web3 = new Web3(fm.getProvider() as Web3['currentProvider']);
    web3Wrapper = wrapProvider(web3.currentProvider);
    return web3Wrapper;
};

export const getWeb3Wrapper = async (): Promise<Web3Wrapper> => {
    while (!web3Wrapper) {
        // if web3Wrapper is not set yet, wait and retry
        await sleep(100);
    }

    return web3Wrapper;
};
