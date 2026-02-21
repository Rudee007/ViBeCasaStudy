import { ArticleCard } from './components/ArticleCard';
import CommentBox from './components/CommentBox';
function App() {

  // console.log('hello world');

  /*
  
/home/rudra/ViBe/CaseStudy/ReactCaseStudy/fifthCaseStudy/src/App.tsx
  5:3  error  Unexpected console statement. Only these console methods are allowed: warn, error  no-console

  
  */



  /*
  solving the third challenge is:

  -there might be the thing like there is no text contain Approve
  
  - another way of test is failing is the text may be rendered asynchronously
  the state update did not occur after few second of implimenting the lint command
  the text is not rendered.
  - another way of text failign is the text might not appear same as we passed it.
  
  
  */
  return (
    <>
      <ArticleCard
        title="who moved my cheese"
        author="me"
        onApprove={() => {}}
     />


      <CommentBox onPost={() => {}} />
    </>
  );
}

export default App;
