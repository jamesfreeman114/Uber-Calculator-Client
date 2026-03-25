import React from "react";
import { useState, useEffect } from "react"

export const Form = () => {

    
const mileageDeductionRate = 0.725; // IRS mileage deduction rate for 2026
const selfEmploymentTaxRate = 0.15; // Approximate self-employment tax rate

const [log, setLog] = useState([])

const [formData, setFormData] = useState({
    fare: 0,
    promotions: 0,
    tips: 0,
    mileage: 0,
    gasPrice: 0,
    mpg: 0,
    hours: 0,
    rides: 0
})

const [totals, setTotals] = useState({
    grossEarnings: 0,
    gasExpense: 0,
    taxes: 0,
    netEarnings: 0,
    perHour: 0,
    perRide: 0
})


// useEffect(() => {
//     // Calculations, to be replaced with actual logic later on.
//     const grossEarnings = formData.fare + formData.promotions + formData.tips;
//     const gasExpense = (formData.mileage / formData.mpg) * formData.gasPrice;
//     const mileageDeduction = formData.mileage * mileageDeductionRate;
//     const afterTaxEarnings = grossEarnings - mileageDeduction;
//     const taxes = afterTaxEarnings * 0.15; // Self employment tax approximation
//     const netEarnings = grossEarnings - gasExpense - taxes;
//     const perHour = formData.hours > 0 ? netEarnings / formData.hours : 0;
//     const perRide = formData.rides > 0 ? netEarnings / formData.rides : 0;

// }, [formData])

    return (
        <main className="container">
            <section>
                <h1 className="header">Uber Calculator</h1>
                <span className="my-text">
                    <p>Fare:</p>
                    <input  type="text" 
                            className="bg-white text-gray-900 rounded p-1 ml-2" 
                            onChange={e => {
                                const copy = {...formData}
                                formData.fare = parseInt(e.target.value) || 0
                                setLog(copy)
                            }}/>
                    <p>Promotions:</p>
                    <input  type="text" 
                            className="bg-white text-gray-900 rounded p-1 ml-2" 
                            onChange={e => {
                                const copy = {...formData}
                                formData.promotions = parseInt(e.target.value) || 0
                                setLog(copy)
                            }}/>
                    <p>Tips:</p>
                    <input  type="text" 
                            className="bg-white text-gray-900 rounded p-1 ml-2" 
                            onChange={e => {
                                const copy = {...formData}
                                formData.tips = parseInt(e.target.value) || 0
                                setLog(copy)
                            }   }/>
                    <p>Mileage:</p>
                    <input  type="text" 
                            className="bg-white text-gray-900 rounded p-1 ml-2" 
                            onChange={e => {
                                const copy = {...formData}
                                formData.mileage = parseInt(e.target.value) || 0
                                setLog(copy)
                            }}/>
                    <p>Gas Price:</p>
                    <input  type="text" 
                            className="bg-white text-gray-900 rounded p-1 ml-2" 
                            onChange={e => {
                                const copy = {...formData}
                                formData.gasPrice = parseFloat(e.target.value) || 0
                                setLog(copy)
                            }}/>
                    <p>MPG:</p>
                    <input  type="text" 
                            className="bg-white text-gray-900 rounded p-1 ml-2" 
                            onChange={e => {
                                const copy = {...formData}
                                formData.mpg = parseFloat(e.target.value) || 0
                                setLog(copy)
                            }}/>
                    <p>Hours:</p>
                    <input  type="text" 
                            className="bg-white text-gray-900 rounded p-1 ml-2" 
                            onChange={e => {
                                const copy = {...formData}
                                formData.hours = parseInt(e.target.value) || 0
                                setLog(copy)
                            }}/>
                    <p>Rides:</p>
                    <input  type="text" 
                            className="bg-white text-gray-900 rounded p-1 ml-2" 
                            onChange={e => {
                                const copy = {...formData}
                                formData.rides = parseInt(e.target.value) || 0
                                setLog(copy)
                            }}/>
                    <fieldset>
                        <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded" onClick={() => {

                            setTotals({
                            grossEarnings: 
                                formData.fare + 
                                formData.promotions + 
                                formData.tips,
                            gasExpense: 
                                (formData.mileage / formData.mpg) * 
                                formData.gasPrice,
                            taxes: 
                                ((
                                formData.fare + 
                                formData.promotions + formData.tips) - 
                                (formData.mileage * mileageDeductionRate)) * 0.15,
                            netEarnings: 
                                (formData.fare + formData.promotions + formData.tips) - ((formData.mileage / formData.mpg) * formData.gasPrice) - (((formData.fare + formData.promotions + formData.tips) - (formData.mileage * mileageDeductionRate)) * selfEmploymentTaxRate),
                            perHour: 
                                formData.hours > 0 ? ((formData.fare + formData.promotions + formData.tips) - ((formData.mileage / formData.mpg) * formData.gasPrice) - (((formData.fare + formData.promotions + formData.tips) - (formData.mileage * mileageDeductionRate)) * selfEmploymentTaxRate)) / formData.hours : 0,
                            perRide: 
                                formData.rides > 0 ? ((formData.fare + formData.promotions + formData.tips) - ((formData.mileage / formData.mpg) * formData.gasPrice) - (((formData.fare + formData.promotions + formData.tips) - (formData.mileage * mileageDeductionRate)) * selfEmploymentTaxRate)) / formData.rides : 0
                        })
                        }}>Calculate</button>
                    </fieldset>              
                </span>
            </section>
        </main>
)}           