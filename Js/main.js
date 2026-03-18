function convertdollar(){

    var dollar = document.getElementById('dollar').value;
    var result = document.getElementById('result');

    
    
    if(dollar==''){
        result.innerHTML = 'please enter a Value';
        return false;
    }
    else if (isNaN(dollar)){
        result.innerHTML = 'please enter a number';
        return false;
    }
    else if (dollar<0){
        result.innerHTML = 'please enter a positve number';
        return false;
    }
    else if (dollar == 0){
        result.innerHTML = 'please enter name rather than zero';
        return false;
    }
    else{
        result.innerHTML= dollar * 55 + 'Egyptian pound';
        return false;
    }




}