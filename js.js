let url = 'https://pokeapi.co/api/v2/pokemon?limit=1305'
let pokemons
let promises = []
let resultElement = document.getElementById("result")
let sortedPokemon

fetch(url)
.then(async (response)=> {
    let data = await response.json()
    if(data.results){
        data.results.forEach(pokemon=> {
            let promise = new Promise((resolve, reject)=> {
                fetch(pokemon.url)
                .then(async (response)=> {
                    if(response.status == 200){
                        resolve(await response.json())
                    }
                    else {
                        reject(response.statusText)
                    }
                })
                .catch((err)=> {
                    reject(err)
                })
            })
            promises.push(promise)
        })
        Promise.all(promises).then((results)=> {
            pokemons = results
            pokemons.forEach((pokemon)=> {
                drawPokemon(pokemon)
            })
        })
    }
})

function drawPokemon(pokemon) {
    // resultElement.innerHTML = ""
    let pokemonElement = document.createElement("div")
    pokemonElement.classList.add("pokemon")
    pokemonElement.innerHTML = `
        <p>id: ${pokemon.id}</p>
        <hr>
        <h1>${pokemon.name}</h1>
        <img src="${pokemon.sprites.front_default}">
    `
    let typeList = document.createElement('ul')
    populateList(pokemon.types, typeList)
    pokemonElement.appendChild(typeList)
    resultElement.appendChild(pokemonElement)
}

function populateList(types, ul){
    types.forEach((type)=> {
        let typeItem = document.createElement('li')
        typeItem.innerText = type.type.name
        ul.appendChild(typeItem)
    })
}

function reDrawSortedPokemons() {
    resultElement.innerHTML = ""
    sortedPokemon.forEach(pokemon => drawPokemon(pokemon))
}
let order = 1
let sortForm = document.querySelector(".sort-form")

sortForm.addEventListener('change', (event)=> {
    //Порядок
    if(event.target.name == "order"){
        switch(event.target.value){
            case 'upsc':
                order = 1
                break
            case 'desc':
                order = -1
                break
        }
    }
    switch(sortForm['sort'].value){
        case 'id': 
            sortedPokemon= pokemons.sort((first,second)=> {
                if(first.id > second.id){
                    return order
                }
                 if(first.id < second.id){
                    return -order
                }
                return 0
            })
            break
            case 'name': 
            sortedPokemon= pokemons.sort((first,second)=> {
                if(first.name > second.name){
                    return order
                }
                 if(first.name < second.name){
                    return -order
                }
                return 0
            })
            break
            case 'hp': 
            sortedPokemon= pokemons.sort((first,second)=> {
                if(first.stats[0].base_stat > second.stats[0].base_stat){
                    return order
                }
                 if(first.stats[0].base_stat < second.stats[0].base_stat){
                    return -order
                }
                return 0
            })
            break
            case 'attack': 
            sortedPokemon= pokemons.sort((first,second)=> {
                if(first.stats[1].base_stat > second.stats[1].base_stat){
                    return order
                }
                 if(first.stats[1].base_stat < second.stats[1].base_stat){
                    return -order
                }
                return 0
            })
            break
            case 'defense': 
            sortedPokemon= pokemons.sort((first,second)=> {
                if(first.stats[2].base_stat > second.stats[2].base_stat){
                    return order
                }
                 if(first.stats[2].base_stat < second.stats[2].base_stat){
                    return -order
                }
                return 0
            })
            break
    }

    reDrawSortedPokemons()
})
document.getElementById('filter-form').addEventListener('submit', (event)=> {
    sortedPokemon = pokemons 
    event.preventDefault()

    if(event.target ['name-filter'].value){
        sortedPokemon = sortedPokemon.filter((pokemon)=>{
            return pokemon.name.indexOf(event.target['name-filter'].value.toLowerCase()) !=-1
        })
    }
    if(event.target['hp-filter-from'].value > 10){
        sortedPokemon = sortedPokemon.filter((pokemon)=>{
            return pokemon.stats[0].base_stat >= event.target['hp-filter-from'].value
        })
    
        
    }
    if(event.target['hp-filter-to'].value < 250){
        sortedPokemon = sortedPokemon.filter((pokemon)=>{
            return pokemon.stats[0].base_stat <= event.target['hp-filter-to'].value
        })
    
        
    }
    if(event.target['attack-filter-from'].value > 5){
        sortedPokemon = sortedPokemon.filter((pokemon)=>{
            return pokemon.stats[1].base_stat >= event.target['attack-filter-from'].value
        })
    
        
    }
    if(event.target['attack-filter-to'].value < 130){
        sortedPokemon = sortedPokemon.filter((pokemon)=>{
            return pokemon.stats[0].base_stat <= event.target['attack-filter-to'].value
        })
    
        
    }
    if(event.target['defence-filter-from'].value > 5){
        sortedPokemon = sortedPokemon.filter((pokemon)=>{
            return pokemon.stats[2].base_stat >= event.target['defence-filter-from'].value
        })
    
        
    }
    if(event.target['defence-filter-to'].value < 180){
        sortedPokemon = sortedPokemon.filter((pokemon)=>{
            return pokemon.stats[2].base_stat <= event.target['defence-filter-to'].value
        })
    
        
    }
      event.target['type'].forEach((filterType)=> {
        if(!filterType.checked){
            sortedPokemon = sortedPokemon.filter((pokemon)=> {
                for (i in pokemon.types){
                    if(pokemon.types[i].type.name == filterType.value)
                    {
                        return false
                    }
                }
                return true
            })
        }
      })

    reDrawSortedPokemons()

})