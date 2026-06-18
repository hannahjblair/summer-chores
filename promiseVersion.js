function mowYard(name) {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            resolve(name + ' finished mowing the yard.');
        }, 2000);
    });
}

function weedEat (name) {
    return new Promise(function(resolve, reject){
        setTimeout(function(){
            if (Math.random() > 0.10) {
                resolve(name + ' finished weed eating.');
            } else {
                reject(name + 'fell asleep after mowing the yard.');
            }
        }, 1500);
    });
}

function trimHedges(name) {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            if (Math.random() > 0.15) {
                resolve(name + ' finished trimming the hedges.');
            } else {
                reject(name + ' fell asleep after weed eating.');
            }
        }, 1000);   
    });     
}

function collectWood(name) {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            if (Math.random() > 0.20) {
                resolve(name + ' finished collecting wood.');
            } else {
                reject(name + ' fell asleep after trimming the hedges');
            }
        }, 2500);
    });
}

function waterGarden(name) {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            if (Math.random() > 0.25) {
                resolve(name + ' finished watering the garden.');
            } else {
                reject(name + ' fell asleep after collecting wood.');
            }
        }, 500);
    });
}

function doSummerChoresPromise(name) {
  mowYard(name).then(function(value) {
    console.log(value); 
    return weedEat(name);
  })
  .then(function(value) {
    console.log(value); 
    return trimHedges(name);
  })
  .then(function(value) {
    console.log(value); 
    return collectWood(name);
  })
  .then(function(value) {
    console.log(value); 
    return waterGarden(name);
  })
  .then(function(value) {
    console.log(value); 
    console.log(name + ' finished all their chores!');
  })
  .catch(function(error) {
    console.error(error);
  });
}

doSummerChoresPromise("Margaret");