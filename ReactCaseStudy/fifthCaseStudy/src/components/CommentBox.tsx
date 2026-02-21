import React, { useState } from 'react';

type Props = {
  onPost: (comment: string) => void;
};

export default function CommentBox({ onPost }: Props) {
  const [value, setValue] = useState('');
//   console.log('hello world');

/*


/home/rudra/ViBe/CaseStudy/ReactCaseStudy/fifthCaseStudy/src/App.tsx
  5:3  error  Unexpected console statement. Only these console methods are allowed: warn, error  no-console

  
when i added the console after adding the rule in eslint it was throwing me error:

Key "rules": Key "no-console":
        Value {"selector":"CallExpression[callee.object.name='console'][callee.property.name!=/^(log|warn|error|info|trace)$/]","message":"Unexpected property on console object was called"} should NOT have additional properties.
                Unexpected property "selector". Expected properties: "allow".

    at Config.validateRulesConfig (/home/rudra/ViBe/CaseStudy/ReactCaseStudy/fifthCaseStudy/node_modules/eslint/lib/config/config.js:612:12)
    at new Config (/home/rudra/ViBe/CaseStudy/ReactCaseStudy/fifthCaseStudy/node_modules/eslint/lib/config/config.js:484:9)
    at [finalizeConfig] (/home/rudra/ViBe/CaseStudy/ReactCaseStudy/fifthCaseStudy/node_modules/eslint/lib/config/flat-config-array.js:212:10)
*/
  return (
    <>
    
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="write comment"
      />

      <button
        onClick={() => {
          onPost(value);
          setValue('');
        }}
      >
        Post
      </button>
    </>
  );
}
