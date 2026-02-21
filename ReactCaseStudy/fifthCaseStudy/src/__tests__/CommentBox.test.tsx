import { render, screen, fireEvent } from '@testing-library/react';
import CommentBox from '../components/CommentBox';

import '@testing-library/jest-dom';

import { vi} from 'vitest';
test('render input and the button', () => {
  render(<CommentBox onPost={() => {}} />);
});

test('on post button clicked', () => {
  const onPostMock = vi.fn();

  render(<CommentBox onPost={onPostMock}/>)


  const input = screen.getByRole('textbox');
  const button = screen.getByRole('button', {name: /post/i});
//   expect(screen.getByText('Approved!')).toBeInTheDocument();

  fireEvent.change(input, {target: {value: 'Hello world'}});
  fireEvent.change(button);
});

test('clears input after button was clicked', () => {

    render(<CommentBox onPost={vi.fn()}/>);

    const input = screen.getByRole('textbox');
    const button = screen.getByRole('button', {name: /post/i});


    fireEvent.change(input, {target: {value: 'Test comment'}});
    fireEvent.change(button);
    
})