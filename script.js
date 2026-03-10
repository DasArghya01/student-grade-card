// console.log('hello world!')

let student = [
  {name: 'Arghya', score: 70},
  {name: 'Rahul', score: 80},
  {name: 'Suman', score: 90},
  {name: 'Arup', score: 95},
  {name: 'Indranil', score: 60}
];

const container = document.querySelector('#container');

function studentGrade () {student.forEach((myStudent) => {
  
  const card = document.createElement('div')
  card.classList.add('childContainer')
  container.appendChild(card);

  card.innerHTML = `<button>${myStudent.name}</button>
  <h3> </h3>
  <h5> Click to see the grade </h5>`

  let colorTag = card.querySelector('h3');
  let information = card.querySelector('h5');
  card.querySelector('button').addEventListener ('click', 
    ()=> {
      card.querySelector('h3').innerText = `Score: ${myStudent.score}`
      let grade = '';

      if (myStudent.score >= 0 && myStudent.score <= 69 ){
        grade = `${myStudent.name}: Better luck next time`
        colorTag.classList.add('failed')
        information.classList.add('information');
      }
      else if (myStudent.score >= 70 && myStudent.score <= 79){
        grade = `${myStudent.name}:  Your grade is C+`
        colorTag.classList.add('gradeC')
        information.classList.add('information');
      }
      else if (myStudent.score >= 80 && myStudent.score <= 89){
        grade = `${myStudent.name}: Your grade is B+`
        colorTag.classList.add('gradeB')
        information.classList.add('information');
      }
      else if (myStudent.score >=90 && myStudent.score <= 100){
        grade = `${myStudent.name}: Your grade is AA+`
        colorTag.classList.add('gradeA')
        information.classList.add('information');
      }


      card.querySelector('h5').innerText = grade;

      })
 
});
}

studentGrade();

