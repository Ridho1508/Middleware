const dataUser = ['Robi','Doni','Fera']

const getAllUser = () =>{
    return dataUser 
} 

const getUserById = (id) =>{
    const result = []
    if(id <= dataUser.length){
        result.push(dataUser[id-1])
        return result
    }

    return []
}

module.exports = {getAllUser, getUserById}