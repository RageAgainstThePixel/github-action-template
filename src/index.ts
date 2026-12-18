import * as core from '@actions/core';

const main = async () => {
    try {
        core.info('Hello World!');
    } catch (error) {
        core.setFailed(error instanceof Error ? error : String(error));
    }
}

main();
