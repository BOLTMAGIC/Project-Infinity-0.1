//priority: 9999999;

// 'all' = log every function, or set to a single function name (e.g. 'create3x3'), or '' to disable
// used to find which recipe we broke :)
// set to '' before publishing the modpack
let debug = '';

function debugLog (name, output, input) {
  if (debug == 'all' || debug == name) {
    console.log(`[${name}] output: ${output}`);
    if (input !== undefined) {
      console.log(`[${name}] input: ${input}`);
    }
  }
}

function shapeless (event, output, input) {
  debugLog('shapeless', output, input);
  event.shapeless(output, input);
}

function create323 (event, output, input) {
  debugLog('create323', output, input);
  event.shaped(output, ['000', '0 0', '000'], {
    0: input[0],
  });
}

function create2x2 (event, output, input) {
  debugLog('create2x2', output, input);
  event.shaped(output, ['01', '23'], {
    0: input[0],
    1: input[1],
    2: input[2],
    3: input[3],
  });
}

function create2x2same (event, output, input) {
  debugLog('create2x2same', output, input);
  event.shaped(output, ['00', '00'], {
    0: input[0],
  });
}

function create3x3 (event, output, input) {
  debugLog('create3x3', output, input);
  event.shaped(output, ['012', '345', '678'], {
    0: input[0],
    1: input[1],
    2: input[2],
    3: input[3],
    4: input[4],
    5: input[5],
    6: input[6],
    7: input[7],
    8: input[8],
  });
}

function create3x3same (event, output, input) {
  debugLog('create3x3same', output, input);
  event.shaped(output, ['000', '000', '000'], {
    0: input[0],
  });
}

function parseStack(str) {
  str = str.trim();
  if (/^\d/.test(str)) {
    const idx = str.indexOf('x');
    return {
      count: parseInt(str.slice(0, idx), 10),
      id: str.slice(idx + 1).trim(),
    };
  }
  return { count: 1, id: str };
}