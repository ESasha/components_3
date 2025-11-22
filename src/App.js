import { useState } from 'react';
import styles from './App.module.css';

export const App = () => {
  const [operand1, setOperand1] = useState('');
  const [operator, setOperator] = useState('');
  const [operand2, setOperand2] = useState('');
  const [isResult, setIsResult] = useState(false);

  const NUMS = ['0','1','2','3','4','5','6','7','8','9'];

  const handleNumberClick = (num) => {
    setIsResult(false);

    if (!operator) {
      setOperand1(prev => prev + num);
    } else {
      setOperand2(prev => prev + num);
    }
  };

  const handleOperatorClick = (op) => {
    if (op === 'C') {
      setOperand1('');
      setOperand2('');
      setOperator('');
      setIsResult(false);
      return;
    }

    if (op === '+' || op === '-') {
      setOperator(op);
      setIsResult(false);
    }

    if (op === '=') {
      if (!operand1 || !operator || !operand2) return;

      const num1 = parseInt(operand1);
      const num2 = parseInt(operand2);
      let result;

      if (operator === '+') result = num1 + num2;
      if (operator === '-') result = num1 - num2;

      setOperand1(String(result));
      setOperand2('');
      setOperator('');
      setIsResult(true);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.display} ${isResult ? styles.result : ''}`}>
        {operand1}{operator}{operand2}
      </div>

      <div className={styles.buttons}>
        {NUMS.map(n => (
          <button key={n} className={styles.btn} onClick={() => handleNumberClick(n)}>
            {n}
          </button>
        ))}

        <button className={styles.btn} onClick={() => handleOperatorClick('+')}>+</button>
        <button className={styles.btn} onClick={() => handleOperatorClick('-')}>-</button>
        <button className={styles.btn} onClick={() => handleOperatorClick('=')}>=</button>
        <button className={styles.btn} onClick={() => handleOperatorClick('C')}>C</button>
      </div>
    </div>
  );
}


